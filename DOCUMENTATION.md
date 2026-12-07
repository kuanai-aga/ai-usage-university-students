# COURSE PROJECT DOCUMENTATION
## Web Application & Empirical Research Study

**Project Topic:** AI Usage Among University Students: An Empirical Study in Kazakhstan  
**Author:** [Insert Student Name]  
**Co-author:** [Insert name or Individual Project]  
**Selected Criteria:** Option 5 — Research study with more than 120 observations (50 points)  
**University:** [Insert University]  
**Course / Instructor:** [Insert course and instructor]  
**Submission Date:** [Insert date]

---

## 1. Project Overview

This project investigates how university students in Kazakhstan use artificial intelligence tools in their academic activities. A responsive web application was developed to introduce the study, collect anonymous questionnaire responses, display descriptive statistics, and export the validated dataset.

The central research question is:

**How does the use of Artificial Intelligence affect the learning habits and academic productivity of university students in Kazakhstan?**

The target is to collect **at least 121 valid, independent observations (n > 120)**. The target is not a completed result: the final observation count and findings must be inserted only after real data collection and cleaning.

## 2. Project Criteria Alignment

The supplied course-project example lists these grading tiers:

| Option | Criteria | Points | Team limit |
|---|---|---:|---|
| 1 | Application using subsets of the course | 25 | 1 student |
| 2 | Research study with 30 observations | 30 | Maximum 2 |
| 3 | Research study with 75 observations | 40 | Maximum 2 |
| 4 | Research study with 100 observations | 45 | Maximum 2 |
| 5 | Research study with more than 120 observations | 50 | Maximum 2 |

This project targets Option 5. The final submission must include the deployed website, source code, documentation, and a dataset with more than 120 validated real observations.

## 3. Research Objectives

1. Identify the AI tools most commonly used by university students.
2. Measure how frequently students use AI for academic activities.
3. Identify the main academic purposes for using AI.
4. Explore students' perceived time savings and productivity impact.
5. Identify concerns related to accuracy, overdependence, academic integrity, privacy, and bias.

### 3.1 Research questions

- RQ1: Which AI tools are most commonly used by students?
- RQ2: How frequently do students use AI tools?
- RQ3: What academic tasks do students use AI for?
- RQ4: How do students perceive AI's effect on their productivity?
- RQ5: What are the main concerns associated with AI use?

### 3.2 Proposed hypotheses

- H1: ChatGPT will be among the most frequently selected AI tools.
- H2: Students who report more frequent AI use will tend to report greater perceived time savings.
- H3: Incorrect information and overdependence will be common concerns.

These are hypotheses, not findings. They must be evaluated using the collected dataset.

## 4. Website Structure and Core Functionality

### 4.1 Pages and sections

**Home:** Introduces the research topic, purpose, target population, and navigation.

**About the Study:** Explains the three research areas: AI adoption, learning impact, and challenges.

**Survey:** Collects participant responses through structured questions. Required fields and selection rules are validated in both the browser and server.

**Statistics:** Displays the total number of valid responses, average perceived productivity rating, AI-tool selections, frequency of use, time-saving responses, and main concerns.

**Dataset Export:** Allows the researcher to download anonymized records in CSV format, which can be opened in Microsoft Excel.

### 4.2 Technical stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Page structure |
| Styling | CSS3 | Responsive visual design |
| Client logic | JavaScript | Form handling and charts |
| Backend | Node.js + Express | API and validation |
| Database | SQLite | Persistent observations |
| Charts | Chart.js | Statistical visualization |
| Export | CSV | Dataset verification and Excel analysis |

## 5. Research Methodology

### 5.1 Study design

The study uses a quantitative, cross-sectional online questionnaire. Each valid submission represents one observation. The questionnaire contains categorical questions and one 1–5 perceived-productivity rating.

### 5.2 Target population

The target population is university students in Kazakhstan. The researcher should distribute the survey through appropriate university student communities and invite eligible participants voluntarily.

### 5.3 Sampling approach

A non-probability convenience sampling approach is planned. Participants are recruited through accessible student networks. Because this is not a random national sample, findings should not be generalized to every university student in Kazakhstan.

### 5.4 Sample size

Target sample size: **n ≥ 121 valid observations**.

The final report must state:
- Total raw submissions: [insert actual number]
- Removed incomplete/invalid submissions: [insert number]
- Removed duplicate submissions: [insert number]
- Final valid observations: [insert actual number]

### 5.5 Questionnaire variables

| Variable | Type | Description |
|---|---|---|
| obs_id | Integer | Unique observation number |
| created_at | Date/time | Server timestamp |
| age_group | Category | Participant age range |
| university | Text/category | University name |
| study_year | Category | Current study level/year |
| ai_tools | Multiple response | AI tools used |
| usage_frequency | Category | Frequency of AI use |
| purposes | Multiple response | Academic purposes |
| time_saved | Category | Perceived time saved |
| productivity_impact | Integer scale | Perceived productivity impact, 1–5 |
| concerns | Category | Main concern about AI |

### 5.6 Data collection procedure

1. Publish the website on an approved hosting platform.
2. Test the form and database using clearly marked test submissions.
3. Delete test records before the official study begins.
4. Share the survey with eligible university students.
5. Collect voluntary responses until the target is exceeded.
6. Export the dataset and check completeness, duplicates, and invalid values.
7. Record the final valid sample size and analyze the cleaned data.

## 6. Data Validation and Privacy

The application checks required fields, allowed answer values, text length, selection counts, rating range, and participant consent. The database enforces a unique respondent token to reduce repeat submissions from the same browser.

The form does not ask for names, email addresses, student IDs, or IP addresses. The respondent token is generated in the browser and stored in local browser storage. This is a basic duplicate-prevention measure, not proof of unique identity: it can be bypassed by using another browser/device or clearing browser storage.

Participation is voluntary. Responses should be reported in aggregate. The researcher must follow instructor and university requirements for consent, participant age, data retention, and research ethics before collecting responses.

## 7. Data Analysis Plan

After collection, analyze the cleaned dataset using Excel or Python/pandas.

Recommended descriptive analyses:
- Frequency and percentage for each categorical variable.
- Most frequently selected AI tools and academic purposes.
- Distribution of usage frequency.
- Mean and distribution of the 1–5 productivity rating.
- Cross-tabulation of usage frequency and perceived time saved.
- Distribution of reported concerns.

For multiple-response questions, each selection is counted separately. Therefore, percentages for AI tools and purposes may sum to more than 100%.

Do not interpret correlation or self-reported perceptions as proof that AI causes improved academic performance.

## 8. Results

**This section must be completed after collecting real responses. Do not submit placeholder or invented results as empirical findings.**

- Total valid observations: [n = ___]
- Most frequently selected AI tool: [insert from dataset]
- Most common usage frequency: [insert from dataset]
- Most common academic purpose: [insert from dataset]
- Average perceived productivity impact: [insert from dataset]
- Most common concern: [insert from dataset]

### 8.1 Main findings

[Write 2–3 paragraphs based on actual charts and calculations. Mention the sample size and important percentages. Explain unexpected results and limitations.]

## 9. Limitations

1. Convenience sampling may not represent all students in Kazakhstan.
2. Responses are self-reported and may contain recall or perception bias.
3. The survey measures perceived productivity, not objective academic grades.
4. A cross-sectional survey cannot establish causation.
5. Browser-token duplicate prevention is limited and is not identity verification.

## 10. Conclusion

[Write the conclusion after the real dataset has been analyzed. Answer each research question using the collected evidence. Do not claim that AI improves academic performance unless the collected data and study design support the statement.]

## 11. Project Links and Deliverables

- Live website: [insert deployed URL]
- Source code repository: [insert GitHub URL]
- Dataset: ai_usage_dataset.csv
- Documentation: this document
- Presentation: [insert presentation filename/link]

## 12. Author Credits

**Author:** [Insert student name]  
**University:** [Insert university]  
**Course / Instructor:** [Insert details]  
**Submission date:** [Insert date]

---

## Appendix A — Survey Instrument

1. What is your age group?
2. Which university do you attend?
3. What is your current study year/level?
4. How often do you use AI tools?
5. Which AI tools do you use? (Select all that apply.)
6. What do you use AI for? (Select all that apply.)
7. Does AI help you save study time?
8. To what extent does AI improve your academic productivity? (1–5)
9. What is your main concern about AI?
10. Do you voluntarily agree to participate in this anonymous academic study?

## Appendix B — Running the Application

1. Install Node.js 18 or newer.
2. Open the project directory in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.
6. Submit a test response and verify that the dashboard updates.
7. Before official collection, remove all test observations from the SQLite database.
8. During the study, download the CSV dataset from the dashboard.
