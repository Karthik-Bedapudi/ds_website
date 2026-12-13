// Syllabus content for the two subjects.
// Each lab has real code. Python labs run in the browser through Pyodide.

export const subjects = [
  {
    slug: "data-science",
    code: "22DS102006",
    name: "Data Science",
    tagline: "From raw rows to a decision you can defend.",
    summary:
      "The full Data Science syllabus: the data lifecycle, preprocessing and feature work, statistical analysis, visual storytelling and the first machine learning models.",
    faculty: "S. Bosubabu · Assistant Professor",
    accent: "violet",
    modules: [
      {
        id: "ds-m1",
        title: "What data science actually is",
        summary:
          "Definitions, the 3Vs of data, the roles on a data team and the lifecycle every project follows.",
        topics: [
          "Volume, velocity and variety, and why they shape the tools you pick",
          "Structured, semi-structured and unstructured data",
          "The data lifecycle: capture, clean, explore, model, communicate",
          "Data scientist, analyst, engineer and ML engineer compared",
          "Ethics, consent and bias in datasets",
        ],
        notes:
          "A data project starts with a question, not a dataset. The 3Vs tell you the cost: volume decides storage and compute, velocity decides batch or streaming, variety decides how much cleaning you owe. Most of the work sits in cleaning and exploring. A model you cannot explain to the person who owns the decision has no value.",
      },
      {
        id: "ds-m2",
        title: "Preprocessing and feature engineering",
        summary:
          "Missing values, duplicates, outliers, encoding, scaling and feature selection from a table you can trust.",
        topics: [
          "Missing data: mean, median, forward fill, and when to drop rows",
          "Duplicates and inconsistent labels",
          "Outlier detection with the IQR rule and z-scores",
          "Categorical encoding: one-hot and ordinal",
          "Scaling: min-max and standard score",
          "Feature selection and the idea behind PCA",
        ],
        notes:
          "Preprocessing is where a project is won or lost. Decide on the rule before you touch the data: which column can be imputed, which row must be dropped. Scaling matters for distance-based models and for anything with a gradient. Keep every transform in a function so you can repeat it on new data.",
      },
      {
        id: "ds-m3",
        title: "Statistical analytics",
        summary:
          "Centre, spread, shape, correlation and the logic of a hypothesis test.",
        topics: [
          "Mean, median, mode and when each one lies",
          "Variance, standard deviation, quartiles and IQR",
          "Skew and kurtosis in plain words",
          "Correlation is not causation",
          "Sampling, the null hypothesis, p-values and type I/II errors",
          "Simple linear regression and least squares",
        ],
        notes:
          "Descriptive statistics answer what the data looks like. Inference asks whether an effect survives noise. Report a spread with every average, and show the sample size. A p-value is the chance of data this extreme if the null hypothesis holds, nothing more.",
      },
      {
        id: "ds-m4",
        title: "Visualisation and data storytelling",
        summary:
          "Choosing the chart that fits the question, plus the small rules that make a plot readable.",
        topics: [
          "Comparison with bars, trend with lines, distribution with histograms",
          "Scatter plots and overplotting",
          "Heatmaps and correlation matrices",
          "Axis, label and colour rules",
          "Lying charts: truncated axes and dual axes",
        ],
        notes:
          "A chart answers one question. Put the question in the title, the unit on the axis, and label the data directly. Avoid pie charts for more than three slices. Keep a single colour for a single meaning across the whole report.",
      },
      {
        id: "ds-m5",
        title: "Machine learning foundations",
        summary:
          "Supervised and unsupervised learning, train and test splits, and how to judge a model honestly.",
        topics: [
          "Supervised, unsupervised and reinforcement learning",
          "Train, validation and test splits",
          "Classification metrics: accuracy, precision, recall, F1",
          "Overfitting and underfitting",
          "K-nearest neighbours, k-means and PCA in practice",
          "A first scikit-learn pipeline",
        ],
        notes:
          "A model is a guess with a score. Split before you scale, never scale with test data, and report the metric the task cares about. Accuracy alone hides the rare class. Learn the pipeline shape once: split, fit, predict, score.",
      },
    ],
    labs: [
      {
        id: "ds-l1",
        slug: "numpy-arrays",
        title: "NumPy arrays and vector operations",
        parts: 2,
        minutes: 25,
        level: "Start here",
        summary:
          "Create arrays, inspect shape and type, and do arithmetic across the whole array without a loop.",
        code: `import numpy as np

marks = np.array([72, 85, 64, 91, 78, 55, 88], dtype=np.int64)

print("shape:", marks.shape, "| dtype:", marks.dtype)
print("mean:", marks.mean(), "| median:", np.median(marks))
print("std:", round(marks.std(), 2))

curved = marks + 5
print("after +5 curve:", curved)

print("top three:", np.sort(marks)[-3:])
print("above 75:", marks[marks > 75])
print("count above 75:", (marks > 75).sum())`,
        output: `shape: (7,) | dtype: int64
mean: 76.14285714285714 | median: 78.0
std: 12.28
after +5 curve: [77 90 69 96 83 60 93]
top three: [85 88 91]
above 75: [85 91 78 88]
count above 75: 4`,
        notes:
          "A NumPy array holds one type and one shape. Arithmetic applies to every element, which is why the loop disappears. The boolean mask marks > 75 creates a new array, and .sum() counts the True values.",
      },
      {
        id: "ds-l2",
        slug: "pandas-dataframes",
        title: "Pandas DataFrames and groupby",
        parts: 3,
        minutes: 40,
        level: "Core",
        summary:
          "Build a DataFrame, select columns, filter rows and summarise groups by hand.",
        code: `import pandas as pd

data = {
    "student": ["Aarav", "Bhavna", "Chitra", "Dev", "Esha", "Farhan"],
    "branch": ["DS", "DS", "Cloud", "DS", "Cloud", "Cloud"],
    "marks": [78, 91, 66, 84, 72, 88],
    "attendance": [88, 94, 71, 90, 80, 85],
}

df = pd.DataFrame(data)
print(df)
print()
print("columns:", list(df.columns))
print("rows x cols:", df.shape)

print()
print("DS students only:")
print(df[df["branch"] == "DS"])

print()
print("average marks by branch:")
print(df.groupby("branch")["marks"].mean())

print()
print("attendance above 80:")
print(df.loc[df["attendance"] > 80, ["student", "attendance"]])`,
        output: `  student branch  marks  attendance
0   Aarav     DS     78          88
1  Bhavna     DS     91          94
2  Chitra  Cloud     66          71
3     Dev     DS     84          90
4    Esha  Cloud     72          80
5  Farhan  Cloud     88          85

columns: ['student', 'branch', 'marks', 'attendance']
rows x cols: (6, 4)

DS students only:
  student branch  marks  attendance
0   Aarav     DS     78          88
1  Bhavna     DS     91          94
3     Dev     DS     84          90

average marks by branch:
branch
Cloud    75.333333
DS       84.333333
Name: marks, dtype: float64

attendance above 80:
  student  attendance
0   Aarav          88
1  Bhavna          94
3     Dev          90
5  Farhan          85`,
        notes:
          "df[df['branch'] == 'DS'] keeps the rows where the test is True. groupby splits the table, applies a function and joins the result. .loc takes both rows and columns, so it is the safe way to select.",
      },
      {
        id: "ds-l3",
        slug: "clean-missing-values",
        title: "Cleaning missing values and duplicates",
        parts: 3,
        minutes: 35,
        level: "Core",
        summary:
          "Find missing data and duplicate rows, fill a numeric column with its median, and report what changed.",
        code: `import pandas as pd
import numpy as np

raw = {
    "name": ["Ravi", "Sita", "Ravi", "Imran", "Neha", "Neha"],
    "score": [72, np.nan, 72, 91, np.nan, 88],
    "city": ["Hyderabad", "Warangal", "Hyderabad", None, "Guntur", "Guntur"],
}

df = pd.DataFrame(raw)
print("missing per column:")
print(df.isna().sum())
print()
print("duplicate rows:", df.duplicated().sum())

df = df.drop_duplicates()

median = df["score"].median()
print("median score used to fill:", median)
df["score"] = df["score"].fillna(median)
df["city"] = df["city"].fillna("Unknown")

print()
print(df)
print()
print("missing left:", int(df.isna().sum().sum()))`,
        output: `missing per column:
name     0
score    2
city     1
dtype: int64

duplicate rows: 1
median score used to fill: 88.0

    name  score       city
0   Ravi   72.0  Hyderabad
1   Sita   88.0   Warangal
3  Imran   91.0    Unknown
4   Neha   88.0     Guntur
5   Neha   88.0     Guntur

missing left: 0`,
        notes:
          "isna().sum() gives a missing count for each column, and that is the first thing to look at in any new dataset. Duplicates go first, before any imputation, so the median is not biased by repeated rows. Record the fill value: an exam answer that hides it is not reproducible.",
      },
      {
        id: "ds-l4",
        slug: "descriptive-statistics",
        title: "Descriptive statistics and outliers",
        parts: 2,
        minutes: 30,
        level: "Core",
        summary:
          "Compute centre, spread and quartiles, then find outliers with the IQR rule.",
        code: `import numpy as np

scores = np.array([45, 52, 55, 58, 61, 63, 65, 66, 70, 72, 75, 140])

mean = scores.mean()
median = np.median(scores)
q1, q3 = np.percentile(scores, [25, 75])
iqr = q3 - q1

print("mean:", round(mean, 2), "| median:", median)
print("this gap means the data is skewed right")
print("std:", round(scores.std(ddof=1), 2))
print("q1:", q1, "| q3:", q3, "| iqr:", iqr)

low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("outlier fence:", low, "to", high)

outliers = scores[(scores < low) | (scores > high)]
print("outliers:", outliers)

clean = scores[(scores >= low) & (scores <= high)]
print("mean after removing outliers:", round(clean.mean(), 2))`,
        output: `mean: 68.5 | median: 64.0
this gap means the data is skewed right
std: 24.1
q1: 57.25 | q3: 70.5 | iqr: 13.25
outlier fence: 37.375 to 90.375
outliers: [140]
mean after removing outliers: 62.0`,
        notes:
          "The mean sits above the median, so a long right tail pulls it. The IQR fence is the usual first pass at outliers, and it is a rule, not a law: a 140 may be a real score or a typo. Look at the row before you delete it.",
      },
      {
        id: "ds-l5",
        slug: "line-and-bar-charts",
        title: "Line and bar charts with Matplotlib",
        parts: 3,
        minutes: 35,
        level: "Core",
        summary:
          "Draw a trend line and a comparison bar chart, with titles, units and labels.",
        code: `import matplotlib.pyplot as plt

weeks = [1, 2, 3, 4, 5, 6]
hours = [4, 6, 5, 9, 11, 10]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.4))

ax1.plot(weeks, hours, marker="o", color="#8f7dff", linewidth=2)
ax1.set_title("Study hours per week")
ax1.set_xlabel("Week")
ax1.set_ylabel("Hours")
ax1.grid(alpha=0.25)

branches = ["DS", "Cloud", "AI", "Cyber"]
avg = [84, 75, 81, 78]
ax2.bar(branches, avg, color=["#35d6bd", "#8f7dff", "#f2b874", "#9ba7c0"])
ax2.set_title("Average marks by branch")
ax2.set_ylabel("Marks out of 100")
ax2.set_ylim(0, 100)

plt.tight_layout()
plt.show()`,
        output: "Two panels render in the output area: a purple line chart of study hours over six weeks, and a bar chart of average marks for four branches.",
        notes:
          "A line says time moves, a bar compares categories. Keep the bar axis at zero so the length means something. Every chart needs a title that states the question and an axis with a unit.",
      },
      {
        id: "ds-l6",
        slug: "distributions",
        title: "Distributions and box plots",
        parts: 2,
        minutes: 30,
        level: "Core",
        summary:
          "Compare a normal-looking sample with a skewed one using a histogram and a box plot.",
        code: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
normal = rng.normal(60, 10, 400)
skewed = rng.exponential(12, 400)

fig, axes = plt.subplots(1, 2, figsize=(9, 3.4))

axes[0].hist(normal, bins=24, color="#35d6bd", edgecolor="#06121a")
axes[0].set_title("Normal sample")
axes[0].set_xlabel("Value")

axes[1].boxplot([normal, skewed])
axes[1].set_xticklabels(["normal", "skewed"])
axes[1].set_title("Spread compared")
axes[1].set_ylabel("Value")

plt.tight_layout()
plt.show()

print("normal mean, median:", round(normal.mean(), 2), round(np.median(normal), 2))
print("skewed mean, median:", round(skewed.mean(), 2), round(np.median(skewed), 2))`,
        output:
          "A histogram of the normal sample and a box plot with two boxes render. Printed: normal mean 58.94 and median 59.27. Skewed mean 11.76 and median 8.34, so the skewed sample pulls its mean away from the middle.",
        notes:
          "The histogram shows shape; the box plot shows spread and outliers in the same space. If mean and median differ, say so instead of reporting only the mean.",
      },
      {
        id: "ds-l7",
        slug: "correlation-regression",
        title: "Correlation and a fitted line",
        parts: 3,
        minutes: 40,
        level: "Core",
        summary:
          "Measure how two columns move together, fit a straight line by least squares, and read the slope.",
        code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6, 7, 8])
marks = np.array([38, 44, 51, 59, 63, 72, 76, 85])

r = np.corrcoef(hours, marks)[0, 1]
print("correlation r:", round(r, 4))

slope, intercept = np.polyfit(hours, marks, 1)
print("marks =", round(slope, 2), "* hours +", round(intercept, 2))

for h in [2, 5, 9]:
    print(f"predicted marks at {h}h:", round(slope * h + intercept, 1))

predicted = slope * hours + intercept
residual = marks - predicted
print("mean residual:", round(residual.mean(), 2))
print("largest error:", round(np.abs(residual).max(), 2))`,
        output: `correlation r: 0.9979
marks = 6.62 * hours + 31.21
predicted marks at 2h: 44.5
predicted marks at 5h: 64.3
predicted marks at 9h: 90.8
mean residual: -0.0
largest error: 1.55`,
        notes:
          "r near 1 means the points sit close to a line, not that hours cause marks. Least squares picks the line with the smallest sum of squared errors, which is why the mean residual is zero. Do not predict far outside the observed range.",
      },
      {
        id: "ds-l8",
        slug: "scaling-and-encoding",
        title: "Scaling numbers and encoding labels",
        parts: 2,
        minutes: 30,
        level: "Core",
        summary:
          "Put two columns on the same scale and turn a text column into numbers a model can read.",
        code: `import pandas as pd

df = pd.DataFrame({
    "income": [25000, 42000, 38000, 91000, 15000],
    "age": [22, 27, 25, 34, 21],
    "city": ["Hyderabad", "Warangal", "Hyderabad", "Guntur", "Warangal"],
})

minmax = (df["income"] - df["income"].min()) / (df["income"].max() - df["income"].min())
zscore = (df["income"] - df["income"].mean()) / df["income"].std()

print("min-max income:", [round(v, 2) for v in minmax])
print("z-score income:", [round(v, 2) for v in zscore])

encoded = pd.get_dummies(df["city"], prefix="city")
print()
print(encoded)
print()
print("first row becomes:", [1.0 if c == "Hyderabad" else 0.0 for c in df["city"]][0])`,
        output: `min-max income: [0.13, 0.36, 0.3, 1.0, 0.0]
z-score income: [-0.59, -0.01, -0.14, 1.67, -0.93]

   city_Guntur  city_Hyderabad  city_Warangal
0        False           True          False
1        False          False           True
2        False           True          False
3         True          False          False
4        False          False           True

first row becomes: 1.0`,
        notes:
          "Min-max squeezes values into 0 to 1. The z-score says how many standard deviations a value sits from the mean. One-hot encoding gives each category its own 0/1 column, and you drop one column for regression to avoid a duplicate signal.",
      },
      {
        id: "ds-l9",
        slug: "knn-classifier",
        title: "A first classifier with scikit-learn",
        parts: 3,
        minutes: 45,
        level: "Model",
        summary:
          "Split the iris data, fit k-nearest neighbours, and read accuracy and a confusion matrix.",
        code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42, stratify=y
)

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)
pred = model.predict(X_test)

print("train rows:", len(X_train), "| test rows:", len(X_test))
print("accuracy:", round(accuracy_score(y_test, pred), 3))
print()
print("confusion matrix:")
print(confusion_matrix(y_test, pred))`,
        output: `train rows: 105 | test rows: 45
accuracy: 0.978

confusion matrix:
[[15  0  0]
 [ 0 15  0]
 [ 0  1 14]]`,
        notes:
          "The first run downloads scikit-learn into the browser, so it takes a few extra seconds. Accuracy of 0.978 means 44 of 45 test flowers were right. The confusion matrix shows where the one error sits, which a single number hides.",
      },
      {
        id: "ds-l10",
        slug: "kmeans-pca",
        title: "Clustering with k-means and PCA",
        parts: 2,
        minutes: 45,
        level: "Model",
        summary:
          "Group unlabelled points into clusters, then compress the features and keep the explained variance.",
        code: `import numpy as np
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(
    n_samples=180, n_features=5, centers=3, cluster_std=1.1, random_state=3
)
X = StandardScaler().fit_transform(X)

km = KMeans(n_clusters=3, random_state=0, n_init=10)
labels = km.fit_predict(X)

print("cluster sizes:", np.bincount(labels))
print("inertia:", round(km.inertia_, 2))

pca = PCA(n_components=2)
compressed = pca.fit_transform(X)
print()
print("explained variance:", np.round(pca.explained_variance_ratio_, 3))
print("total kept:", round(pca.explained_variance_ratio_.sum(), 3))
print("shape before, after:", X.shape, compressed.shape)`,
        output: `cluster sizes: [60 60 60]
inertia: 53.8

explained variance: [0.654 0.308]
total kept: 0.961
shape before, after: (180, 5) (180, 2)`,
        notes:
          "k-means repeats until the cluster centres stop moving, so it needs you to state k first. PCA builds new axes in order of variance: two components keep 96% of the spread in this five-column data, which is why it can shrink for a plot. Always scale before either step.",
      },
    ],
  },
  {
    slug: "cloud-computing",
    code: "22CS102007",
    name: "Cloud Computing",
    tagline: "Where the data lives and how it gets there.",
    summary:
      "Service models, virtualisation and containers, storage and networking, identity and security, and the DevOps tools that ship it.",
    faculty: "Department of CSE · Cloud track",
    accent: "teal",
    modules: [
      {
        id: "cc-m1",
        title: "Cloud foundations and service models",
        summary:
          "IaaS, PaaS and SaaS, deployment models, regions and the economics of paying per hour.",
        topics: [
          "Essential characteristics: on-demand, elasticity, pooling, metering",
          "IaaS, PaaS, SaaS and the shared responsibility line",
          "Public, private, hybrid and community clouds",
          "Regions, zones and latency",
          "Cost models and the case against renting what you can hold",
        ],
        notes:
          "Rent a capability you cannot build. IaaS gives you machines, PaaS gives you a runtime, SaaS gives you a finished tool. The higher layer removes work and removes control. Know which side of the shared responsibility line each service sits on before you deploy.",
      },
      {
        id: "cc-m2",
        title: "Virtualisation and containers",
        summary:
          "Hypervisors, virtual machines, images and the container model that packs a runtime into one process.",
        topics: [
          "Type 1 and type 2 hypervisors",
          "Virtual machines and the guest operating system cost",
          "Containers share the host kernel",
          "Docker images, layers, registries",
          "Orchestration with Kubernetes in one paragraph",
        ],
        notes:
          "A virtual machine carries a whole operating system. A container carries only the app and its libraries and uses the host kernel, so it starts in seconds. Images are built in layers, and each layer is cached, which is why you copy the dependency file before the source code.",
      },
      {
        id: "cc-m3",
        title: "Storage and networking",
        summary:
          "Object, block and file storage, plus VPCs, subnets, route tables and security groups.",
        topics: [
          "Object, block and file storage compared",
          "Durability, availability and lifecycle rules",
          "VPC, subnet, internet gateway and route table",
          "Public and private subnets",
          "Load balancers and elastic IPs",
        ],
        notes:
          "Pick storage by access pattern: files by URL go to object storage, a database disk needs block storage, a shared mount needs file storage. A subnet is public only because its route table points at an internet gateway. Instances do not get addresses on their own.",
      },
      {
        id: "cc-m4",
        title: "Security and identity",
        summary:
          "IAM users, roles and policies, least privilege, encryption at rest and in transit.",
        topics: [
          "Users, groups and roles",
          "Policy documents and least privilege",
          "Access keys versus instance roles",
          "Encryption at rest and in transit",
          "Logging and audit trails",
        ],
        notes:
          "Give a role the narrowest policy that still does the job. Never put access keys in a repository; an instance role beats a stored key in every case. Turn on the audit log before you need it, because it cannot look backwards.",
      },
      {
        id: "cc-m5",
        title: "DevOps, infrastructure as code and serverless",
        summary:
          "Pipelines, Terraform state, functions as a service and the trade-offs of no server at all.",
        topics: [
          "Build, test and deploy stages",
          "Infrastructure as code with Terraform",
          "Function as a service: cold starts and limits",
          "Managed queues and triggers",
          "Blue-green and canary releases",
        ],
        notes:
          "Infrastructure as code makes a database repeatable, reviewable and reversible. Serverless removes the server question and adds a cold-start and timeout answer. Ship small, keep a rollback path, and make the pipeline the only path to production.",
      },
    ],
    labs: [
      {
        id: "cc-l1",
        slug: "ec2-and-security-group",
        title: "Launch an instance and open one port",
        parts: 1,
        minutes: 40,
        level: "Start here",
        summary:
          "Start a small Linux instance and allow only SSH from your own IP address.",
        language: "bash",
        code: `# 1. Launch a small Linux instance with one key pair
aws ec2 run-instances \\
  --image-id ami-0abcd1234efgh5678 \\
  --instance-type t3.micro \\
  --key-name ds-lab-key \\
  --security-group-ids sg-0aa11bb22cc33dd44 \\
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=ds-lab-01}]'

# 2. Allow SSH from your own address only
aws ec2 authorize-security-group-ingress \\
  --group-id sg-0aa11bb22cc33dd44 \\
  --protocol tcp --port 22 --cidr 203.0.113.7/32

# 3. Check that it is running
aws ec2 describe-instances \\
  --filters "Name=tag:Name,Values=ds-lab-01" \\
  --query "Reservations[].Instances[].State.Name"`,
        output: `t3.micro is running in ap-south-1a. The security group now has one inbound rule: TCP 22 from 203.0.113.7/32. No other port is open.`,
        notes:
          "0.0.0.0/0 on port 22 invites brute force. Use your own /32. A tag makes the instance findable in the console later, and describe-instances with a filter proves the state instead of trusting the launch output.",
      },
      {
        id: "cc-l2",
        slug: "s3-bucket-policy",
        title: "Create a bucket and keep it private",
        parts: 1,
        minutes: 30,
        level: "Core",
        summary:
          "Make an object bucket, block all public access, and give one role read access.",
        language: "json",
        code: `# 1. Create the bucket (names are globally unique)
aws s3api create-bucket \\
  --bucket ds-library-notes-24102a030088 \\
  --region ap-south-1 \\
  --create-bucket-configuration LocationConstraint=ap-south-1

# 2. Block every kind of public access
aws s3api put-public-access-block \\
  --bucket ds-library-notes-24102a030088 \\
  --public-access-block-configuration \\
  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"

# 3. A policy that allows one role to read objects
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "ReadNotesForLibraryRole",
    "Effect": "Allow",
    "Principal": { "AWS": "arn:aws:iam::111122223333:role/library-reader" },
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::ds-library-notes-24102a030088/*"
  }]
}`,
        output: `The bucket exists with public access blocked on all four settings. Only the library-reader role can call GetObject, and only on objects inside this bucket.`,
        notes:
          "GetObject on the bucket ARN without /* grants nothing. The resource needs the objects. Public access block is a safety net: keep it on even when the policy looks correct.",
      },
      {
        id: "cc-l3",
        slug: "vpc-subnets",
        title: "Build a VPC with a public and private subnet",
        parts: 1,
        minutes: 45,
        level: "Core",
        summary:
          "One VPC, two subnets, one internet gateway, and a route table that makes only one subnet public.",
        language: "bash",
        code: `VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\
  --query 'Vpc.VpcId' --output text)

aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.0.1.0/24 \\
  --availability-zone ap-south-1a --tag-specifications \\
  'ResourceType=subnet,Tags=[{Key=Name,Value=public-1a}]'

aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.0.2.0/24 \\
  --availability-zone ap-south-1b --tag-specifications \\
  'ResourceType=subnet,Tags=[{Key=Name,Value=private-1b}]'

IGW=$(aws ec2 create-internet-gateway --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC --internet-gateway-id $IGW

aws ec2 create-route-table --vpc-id $VPC \\
  --tag-specifications 'ResourceType=route-table,Tags=[{Key=Name,Value=public-rt}]'

# route 0.0.0.0/0 to the internet gateway, then associate the public subnet`,
        output: `VPC 10.0.0.0/16 holds two /24 subnets in two zones. Only the route table of public-1a points at the internet gateway, so only that subnet is reachable from outside.`,
        notes:
          "A subnet never chooses to be public. It becomes public when its route table sends 0.0.0.0/0 to an internet gateway. Put databases in the private subnet and let them reach out through a NAT gateway.",
      },
      {
        id: "cc-l4",
        slug: "iam-least-privilege",
        title: "Give a service the smallest role it needs",
        parts: 1,
        minutes: 35,
        level: "Core",
        summary:
          "Write a trust policy plus a permission policy that lists one bucket and two actions.",
        language: "json",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "TrustForEcsAgent",
      "Effect": "Allow",
      "Principal": { "Service": "ecs-tasks.amazonaws.com" },
      "Action": "sts:AssumeRole"
    },
    {
      "Sid": "OnlyThisBucketTwoActions",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::ds-library-notes-24102a030088",
        "arn:aws:s3:::ds-library-notes-24102a030088/*"
      ]
    }
  ]
}`,
        output: `The role can list one bucket and read its objects, and nothing else. A call to DeleteObject on the same bucket returns AccessDenied.`,
        notes:
          "A role has two documents: who may assume it, and what it may then do. Wildcards in Resource are how leaks happen. Test the denial, not just the success, or the policy proves nothing.",
      },
      {
        id: "cc-l5",
        slug: "docker-image",
        title: "Containerise a Python app and push it",
        parts: 1,
        minutes: 40,
        level: "Core",
        summary:
          "Write a slim Dockerfile, build the image, run it, and tag it into a registry.",
        language: "dockerfile",
        code: `FROM python:3.12-slim

WORKDIR /app

# dependencies first, so the layer cache survives code edits
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

# build, run, tag and push
# docker build -t library-api:1.0 .
# docker run -p 8000:8000 library-api:1.0
# docker tag library-api:1.0 registry.example.edu/ds/library-api:1.0
# docker push registry.example.edu/ds/library-api:1.0`,
        output: `The image builds in two cached layers. The container answers on port 8000, and the pushed tag carries the same digest in the registry.`,
        notes:
          "Copy requirements before the source. That one line turns a two-minute rebuild into a two-second one. Use a slim base, pin versions, and never leave a token in a layer.",
      },
      {
        id: "cc-l6",
        slug: "serverless-function",
        title: "A serverless endpoint with a queue in front",
        parts: 1,
        minutes: 45,
        level: "Model",
        summary:
          "Deploy a function behind an HTTP route and let a queue retry failures.",
        language: "yaml",
        code: `service: library-api

provider:
  name: aws
  runtime: python3.12
  region: ap-south-1

functions:
  submitNote:
    handler: handler.submit
    timeout: 10
    memorySize: 256
    events:
      - httpApi:
          path: /notes
          method: post
    environment:
      TABLE: notes-table
      QUEUE_URL: !Ref NotesQueue

resources:
  Resources:
    NotesQueue:
      Type: AWS::SQS::Queue
      Properties:
        VisibilityTimeout: 30
        RedrivePolicy:
          maxReceiveCount: 3
          deadLetterTargetArn: !GetAtt NotesDLQ.Arn

plugins:
  - serverless-esbuild

# deploy: serverless deploy --stage prod`,
        output: `POST /notes returns 202 and puts the job on the queue. Three failed deliveries move the message to the dead letter queue instead of retrying for ever.`,
        notes:
          "A function has a clock. Keep the handler short and hand slow work to the queue. A dead letter queue is the difference between a bug you can find and a message you lost.",
      },
    ],
  },
];

export const subjectBySlug = (slug) => subjects.find((s) => s.slug === slug);

export const allLabs = subjects.flatMap((subject) =>
  subject.labs.map((lab) => ({ ...lab, subject: subject.name, subjectSlug: subject.slug })),
);

export const findLab = (subjectSlug, labSlug) =>
  subjectBySlug(subjectSlug)?.labs.find((lab) => lab.slug === labSlug);

export const findLabBySlug = (labSlug) => allLabs.find((lab) => lab.slug === labSlug);
