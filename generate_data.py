
import pandas as pd
import random
from faker import Faker
import datetime

fake = Faker('en_IN')
Faker.seed(42)
random.seed(42)

# Configuration
NUM_RECORDS = 1500

# Constants for realistic data generation
JOB_ROLES = [
    'Data Analyst', 'Business Analyst', 'Data Scientist', 'Machine Learning Engineer', 
    'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Product Manager', 'HR Manager', 'Graphic Designer', 'Content Writer', 'Marketing Manager'
]

LOCATIONS = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Noida', 'Gurgaon', 'Kolkata', 'Ahmedabad']

SKILLS_POOL = {
    'Data Analyst': ['Excel', 'SQL', 'Python', 'Tableau', 'Power BI'],
    'Business Analyst': ['Excel', 'SQL', 'Power BI', 'Communication', 'JIRA'],
    'Data Scientist': ['Python', 'R', 'Machine Learning', 'SQL', 'TensorFlow'],
    'Software Engineer': ['Java', 'C++', 'Python', 'SQL', 'Git'],
    'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Angular'],
    'Backend Developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB'],
    'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'SQL', 'AWS'],
    'Marketing Manager': ['SEO', 'Google Analytics', 'Social Media', 'Content Strategy'],
    'HR Manager': ['Recruiting', 'Communication', 'Employee Relations', 'Excel'],
    'Graphic Designer': ['Photoshop', 'Illustrator', 'Figma', 'InDesign']
}

JOB_TYPES = ['Full-Time', 'Part-Time', 'Internship', 'Contract']

def generate_salary(role, exp_level, job_type):
    base_salary = 300000  # 3 LPA
    
    if job_type == 'Internship':
        return random.randint(5000, 30000)  # Stipend per month
    
    multiplier = 1
    if exp_level == 'Mid-Level': multiplier = 1.5
    elif exp_level == 'Senior-Level': multiplier = 2.5
    
    role_factor = 1.0
    if 'Data' in role or 'Engineer' in role: role_factor = 1.2
    
    salary = base_salary * multiplier * role_factor
    salary += random.randint(-50000, 100000)
    
    return int(salary)

def get_skills(role):
    # Get base skills for the role
    base = SKILLS_POOL.get(role, ['Communication', 'Excel'])
    # Pick 3-5 random skills from base, if not enough pick all, else sample
    if len(base) > 0:
        return ", ".join(random.sample(base, k=min(len(base), random.randint(3, 5))))
    return "Communication"

# Data Generation
data = []

for _ in range(NUM_RECORDS):
    job_role = random.choice(JOB_ROLES)
    company = fake.company()
    location = random.choice(LOCATIONS)
    
    # Experience Level
    exp_level = random.choices(['Entry-Level', 'Mid-Level', 'Senior-Level'], weights=[0.4, 0.4, 0.2])[0]
    if 'Internship' in JOB_TYPES:
         # Some randomness for job type based on exp
         if exp_level == 'Entry-Level':
             job_type = random.choices(JOB_TYPES, weights=[0.6, 0.05, 0.3, 0.05])[0]
         else:
             job_type = random.choices(['Full-Time', 'Contract'], weights=[0.9, 0.1])[0]
    
    salary = generate_salary(job_role, exp_level, job_type)
    
    # Introduce missing values for salary (approx 5%)
    if random.random() < 0.05:
        salary = None

    posted_date = fake.date_between(start_date='-60d', end_date='today')
    
    data.append({
        'Job Role': job_role,
        'Company Name': company,
        'Location': location,
        'Required Skills': get_skills(job_role),
        'Experience Level': exp_level,
        'Salary': salary,
        'Job Type': job_type,
        'Posted Date': posted_date
    })

# Create DataFrame
df = pd.DataFrame(data)

# Introduce duplicates (approx 2%)
duplicates = df.sample(frac=0.02)
df = pd.concat([df, duplicates])

print(f"Initial shape: {df.shape}")

# Data Cleaning
# 1. Remove Duplicates
df.drop_duplicates(inplace=True)

# 2. Handle missing salary values
# Calculate median salary for each job role and experience level to fill NaNs
df['Salary'] = df.groupby(['Job Role', 'Experience Level'])['Salary'].transform(lambda x: x.fillna(x.median()))

# 3. Create Salary Categories
def categorize_salary(row):
    sal = row['Salary']
    j_type = row['Job Type']
    
    if j_type == 'Internship':
        if sal < 10000: return 'Low Stipend'
        elif sal < 20000: return 'Medium Stipend'
        else: return 'High Stipend'
    else:
        if sal < 400000: return '< 4 LPA'
        elif sal < 800000: return '4-8 LPA'
        elif sal < 1200000: return '8-12 LPA'
        else: return '12+ LPA'

df['Salary Category'] = df.apply(categorize_salary, axis=1)

print(f"Final shape after cleaning: {df.shape}")

# Save to CSV
output_file = 'cleaned_job_market_data.csv'
df.to_csv(output_file, index=False)
print(f"Data saved to {output_file}")
