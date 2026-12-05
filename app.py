import os
from flask import (
    Flask, render_template, request,
    redirect, url_for, flash, session
)
from functools import wraps
import sqlite3

app = Flask(__name__)

# Change these before deploying your project
app.secret_key = os.environ.get("SECRET_KEY", "local-development-key")

ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "Cyber@123")

DATABASE = "cybershield.db"


# DATABASE CONNECTION
def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# CREATE DATABASE TABLE
def create_table():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


# ADMIN LOGIN PROTECTION
def login_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if "admin" not in session:
            return redirect(url_for("admin_login"))
        return function(*args, **kwargs)

    return wrapper


# HOME PAGE
@app.route("/")
def home():
    return render_template("website.html")


# CONTACT FORM
@app.route("/contact", methods=["POST"])
def contact():

    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    subject = request.form.get("subject", "").strip()
    message = request.form.get("message", "").strip()

    if not all([name, email, subject, message]):
        flash("Please fill in all fields.", "error")
        return redirect(url_for("home") + "#contact")

    connection = get_db_connection()

    connection.execute("""
        INSERT INTO contacts (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    """, (name, email, subject, message))

    connection.commit()
    connection.close()

    flash("Your message has been submitted successfully!", "success")

    return redirect(url_for("home") + "#contact")


# ADMIN LOGIN PAGE
@app.route("/admin/login", methods=["GET", "POST"])
def admin_login():

    if request.method == "POST":

        username = request.form.get("username", "")
        password = request.form.get("password", "")

        if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:
            session.clear()
            session["admin"] = username

            return redirect(url_for("admin_dashboard"))

        flash("Invalid username or password.", "error")

    return render_template("admin_login.html")


# ADMIN DASHBOARD
@app.route("/admin/dashboard")
@login_required
def admin_dashboard():

    connection = get_db_connection()

    total_messages = connection.execute(
        "SELECT COUNT(*) FROM contacts"
    ).fetchone()[0]

    contacts = connection.execute(
        "SELECT * FROM contacts ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return render_template(
        "admin_dashboard.html",
        contacts=contacts,
        total_messages=total_messages
    )


# DELETE CONTACT MESSAGE
@app.route("/admin/delete/<int:contact_id>", methods=["POST"])
@login_required
def delete_contact(contact_id):

    connection = get_db_connection()

    connection.execute(
        "DELETE FROM contacts WHERE id = ?",
        (contact_id,)
    )

    connection.commit()
    connection.close()

    flash("Message deleted successfully!", "success")

    return redirect(url_for("admin_dashboard"))


# ADMIN LOGOUT
@app.route("/admin/logout")
@login_required
def admin_logout():

    session.clear()
    return redirect(url_for("admin_login"))

# Create database table when the application starts
create_table()

if __name__ == "__main__":
    app.run(debug=True)
