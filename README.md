# StudyPulse – AI-Powered Personalized Study Scheduler

## Overview

StudyPulse is an intelligent learning assistant that helps students optimize their study schedules based on productivity patterns, subject difficulty, focus levels, and burnout risk.

Unlike traditional static timetables, StudyPulse uses machine learning and data-driven insights to identify a student's "golden hours"—the times when they are most focused and productive. The platform generates personalized study plans that improve learning efficiency and reduce academic stress.

---

## Problem Statement

Students often struggle with rigid study schedules that fail to account for individual learning behaviors. Conventional timetables do not consider:

- Peak productivity periods
- Subject difficulty levels
- Focus and concentration patterns
- Fatigue and burnout effects
- Personalized learning preferences

As a result, students may spend more time studying while achieving lower retention and productivity.

---

## Solution

StudyPulse leverages Artificial Intelligence and Machine Learning to create adaptive study schedules tailored to each student's unique learning profile.

The system analyzes:

- Daily productivity trends
- Subject complexity
- Study duration
- Focus levels
- Energy fluctuations
- Historical performance data

Based on these insights, StudyPulse recommends the most effective study times and subject allocation strategies.

---

## Features

### Personalized Study Planning
- Generates customized study schedules
- Allocates subjects based on focus levels
- Recommends optimal study durations

### Productivity Analysis
- Tracks daily productivity patterns
- Identifies peak performance hours
- Monitors learning consistency

### Smart Subject Allocation
- Assigns difficult subjects during high-focus periods
- Schedules lighter tasks during low-energy periods

### Burnout Prevention
- Detects over-scheduling risks
- Recommends breaks and recovery periods

### User Authentication
- Secure student registration and login
- Personalized dashboard access

### Interactive Dashboard
- Real-time schedule visualization
- Progress tracking
- Productivity insights

---

## Project Architecture

```text
StudyPulse
│
├── frontend/
│   ├── User Interface
│   └── Schedule Visualization
│
├── backend/
│   ├── ML Recommendation Engine
│   ├── User Management
│   └── Productivity Analysis
│
├── database.py
├── streamlit_app.py
├── users.db
├── users.json
├── requirements.txt
└── README.md
```

---

## Technology Stack

### Frontend
- Streamlit
- HTML
- CSS

### Backend
- Python
- Flask/FastAPI (if used)
- SQLite

### Machine Learning
- Scikit-Learn
- Pandas
- NumPy

### Database
- SQLite
- JSON Storage

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Tejaswimadastu/Studypulse.git
cd Studypulse
```

### Create Virtual Environment

```bash
python -m venv venv
```

Activate:

**Windows**

```bash
venv\Scripts\activate
```

**Linux / macOS**

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Running the Application

Start the Streamlit application:

```bash
streamlit run streamlit_app.py
```

Application will be available at:

```text
http://localhost:8501
```

---

## How It Works

1. Student registers or logs in.
2. User provides study preferences and productivity information.
3. The AI engine analyzes:
   - Focus levels
   - Subject difficulty
   - Study habits
4. StudyPulse identifies the student's optimal study hours.
5. A personalized timetable is generated.
6. Recommendations are continuously improved based on user interactions.

---

## Example Workflow

```text
Input:
- Mathematics (High Difficulty)
- Biology (Medium Difficulty)
- English (Low Difficulty)

Productivity Peak:
8:00 AM – 11:00 AM

Output:
8:00 AM – Mathematics
9:30 AM – Mathematics Practice
10:30 AM – Biology
2:00 PM – English Reading
```

---

## Future Enhancements

- Deep Learning-based productivity prediction
- Mobile application support
- Calendar integration
- Exam preparation mode
- AI chatbot study assistant
- Performance analytics dashboard
- Multi-user collaboration

---

## Applications

- Personalized Learning Systems
- Educational Technology Platforms
- Student Productivity Management
- Academic Performance Optimization
- Smart Learning Assistants

---

## Team

**Tejaswi Madastu**

GitHub: https://github.com/Tejaswimadastu

---

## License

This project was developed for educational and hackathon purposes.
