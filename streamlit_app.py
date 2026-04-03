import streamlit as st
import pickle
import numpy as np
import json
import os

# Load model
model = pickle.load(open("backend/model.pkl", "rb"))

st.set_page_config(page_title="StudyPulse AI", layout="wide")

# ---------- STYLE (MAKE IT BEAUTIFUL) ----------
st.markdown("""
<style>
.stApp {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
}

.title {
    font-size: 42px;
    font-weight: bold;
}

.card {
    background: rgba(255,255,255,0.15);
    padding: 20px;
    border-radius: 20px;
    backdrop-filter: blur(10px);
}

.metric {
    background: rgba(255,255,255,0.12);
    padding: 12px;
    border-radius: 12px;
    margin: 8px 0;
}
</style>
""", unsafe_allow_html=True)

# ---------- USER FILE ----------
USER_FILE = "users.json"
if not os.path.exists(USER_FILE):
    with open(USER_FILE, "w") as f:
        json.dump({}, f)

def load_users():
    return json.load(open(USER_FILE))

def save_users(users):
    json.dump(users, open(USER_FILE, "w"))

# ---------- SESSION ----------
if "user" not in st.session_state:
    st.session_state.user = None
if "page" not in st.session_state:
    st.session_state.page = "login"

# ---------- RECOMMEND ----------
def get_recommendation(score):
    if score > 8:
        return "🔥 Peak time! Study hardest subject"
    elif score > 6:
        return "👍 Good time for medium subjects"
    else:
        return "😴 Low focus. Take rest"

# ---------- LOGIN ----------
def login():
    st.markdown("""
    <style>
    .login-box {
        width: 350px;
        margin: auto;
        margin-top: 100px;
        padding: 25px;
        border-radius: 15px;
        background: rgba(255,255,255,0.15);
        backdrop-filter: blur(10px);
        text-align: center;
    }
    </style>
    """, unsafe_allow_html=True)

    st.markdown('<div class="login-box">', unsafe_allow_html=True)

    st.markdown("## 🔐 Login")

    email = st.text_input("Email")
    password = st.text_input("Password", type="password")

    col1, col2 = st.columns(2)

    with col1:
        login_btn = st.button("Login")

    with col2:
        signup_btn = st.button("Signup")

    if login_btn:
        users = load_users()
        if email in users and users[email] == password:
            st.session_state.user = email
            st.rerun()
        else:
            st.error("Invalid credentials")

    if signup_btn:
        st.session_state.page = "signup"
        st.rerun()

    st.markdown('</div>', unsafe_allow_html=True)

# ---------- SIGNUP ----------
def signup():
    st.markdown('<div class="login-box">', unsafe_allow_html=True)

    st.markdown("## 📝 Signup")

    email = st.text_input("Email")
    password = st.text_input("Password", type="password")

    col1, col2 = st.columns(2)

    with col1:
        create_btn = st.button("Create")

    with col2:
        back_btn = st.button("Back")

    if create_btn:
        users = load_users()
        if email in users:
            st.warning("User exists")
        else:
            users[email] = password
            save_users(users)
            st.success("Account created!")

    if back_btn:
        st.session_state.page = "login"
        st.rerun()

    st.markdown('</div>', unsafe_allow_html=True)

# ---------- DASHBOARD ----------
def dashboard():
    st.markdown('<div class="title">🚀 StudyPulse AI</div>', unsafe_allow_html=True)
    st.write(f"Welcome 👤 {st.session_state.user}")

    if st.button("Logout"):
        st.session_state.user = None
        st.rerun()

    col1, col2 = st.columns([2,1])

    # LEFT
    with col1:
        st.subheader("📊 Dashboard")

        st.markdown('<div class="metric">⭐ Find your golden hours</div>', unsafe_allow_html=True)
        st.markdown('<div class="metric">⚡ Avoid burnout</div>', unsafe_allow_html=True)
        st.markdown('<div class="metric">📈 Improve productivity</div>', unsafe_allow_html=True)

    # RIGHT
    with col2:
        st.markdown('<div class="card">', unsafe_allow_html=True)
        st.subheader("⚡ Predict Now")

        hour = st.number_input("Hour (0-23)", 0, 23, 10)
        energy = st.number_input("Energy (1-10)", 1, 10, 5)
        focus = st.number_input("Focus (1-10)", 1, 10, 5)
        difficulty = st.number_input("Difficulty (1-5)", 1, 5, 3)
        sleep = st.number_input("Sleep Hours", 0, 12, 6)

        if st.button("📊 Predict"):
            pred = model.predict([[hour, energy, focus, difficulty, sleep]])[0]
            st.success(f"Score: {round(pred,2)}")
            st.info(get_recommendation(pred))

        if st.button("🔥 Find Best Time"):
            hours = list(range(24))
            scores = []

            for h in hours:
                pred = model.predict([[h, energy, focus, difficulty, sleep]])[0]
                scores.append(pred)

            best = hours[np.argmax(scores)]

            st.success(f"Best Time: {best}:00")
            st.info(get_recommendation(scores[best]))

            # 🔥 FIXED GRAPH
            st.line_chart({"Productivity": scores})

        st.markdown('</div>', unsafe_allow_html=True)

# ---------- ROUTING ----------
if st.session_state.user:
    dashboard()
else:
    if st.session_state.page == "login":
        login()
    else:
        signup()