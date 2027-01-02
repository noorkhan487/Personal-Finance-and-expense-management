from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

# Improved training data
training_data = [

    # FOOD
    ("pizza burger restaurant lunch dinner", "Food"),
    ("milk vegetables fruits groceries coffee", "Food"),
    ("breakfast snacks food grocery shopping", "Food"),
    ("rice wheat flour cooking oil", "Food"),
    ("chicken fish meat eggs", "Food"),
    ("tea coffee juice cold drinks", "Food"),
    ("restaurant food delivery swiggy zomato", "Food"),
    ("sandwich pasta noodles", "Food"),

    # TRANSPORTATION
    ("bus taxi train uber petrol", "Transportation"),
    ("flight ticket auto cab metro", "Transportation"),
    ("fuel railway fare travel", "Transportation"),
    ("uber ride to office", "Transportation"),
    ("bus pass metro card", "Transportation"),
    ("car petrol diesel", "Transportation"),
    ("rickshaw fare", "Transportation"),
    ("train reservation ticket", "Transportation"),

    # SHOPPING
    ("clothes shoes dress shopping", "Shopping"),
    ("mobile laptop electronics accessories", "Shopping"),
    ("amazon purchase online shopping", "Shopping"),
    ("shirt jeans jacket", "Shopping"),
    ("headphones smartwatch", "Shopping"),
    ("bag purse wallet", "Shopping"),
    ("furniture home decoration", "Shopping"),
    ("cosmetics beauty products", "Shopping"),

    # BILLS
    ("electricity water gas bill", "Bills"),
    ("internet wifi phone recharge", "Bills"),
    ("house rent maintenance", "Bills"),
    ("monthly electricity payment", "Bills"),
    ("mobile phone bill", "Bills"),
    ("water supply bill", "Bills"),
    ("gas cylinder payment", "Bills"),
    ("internet broadband payment", "Bills"),

    # ENTERTAINMENT
    ("movie cinema netflix games", "Entertainment"),
    ("concert music party", "Entertainment"),
    ("amusement park", "Entertainment"),
    ("netflix monthly subscription", "Entertainment"),
    ("spotify music subscription", "Entertainment"),
    ("video games gaming", "Entertainment"),
    ("movie tickets", "Entertainment"),
    ("theatre entertainment", "Entertainment"),

    # EDUCATION
    ("school college books fees", "Education"),
    ("university course tuition", "Education"),
    ("notebook stationery exam", "Education"),
    ("online learning course", "Education"),
    ("school tuition fees", "Education"),
    ("college admission fees", "Education"),
    ("study materials books", "Education"),
    ("educational workshop", "Education"),

    # OTHER
    ("donation charity gift", "Other"),
    ("personal miscellaneous expense", "Other"),
    ("birthday gift", "Other"),
    ("charity donation", "Other"),
    ("personal expense", "Other"),
    ("unexpected expenses", "Other"),
    ("general miscellaneous payment", "Other"),
    ("community donation", "Other")
]

X = [item[0] for item in training_data]
y = [item[1] for item in training_data]

# Machine Learning Pipeline
model = Pipeline([
    ("vectorizer", TfidfVectorizer(ngram_range=(1, 2))),
    ("classifier", LogisticRegression(max_iter=2000))
])

# Train model
model.fit(X, y)


def categorize_expense(description):

    if not isinstance(description, str) or not description.strip():
        raise ValueError("Please enter an expense description.")

    probabilities = model.predict_proba([description])[0]

    best_index = probabilities.argmax()

    prediction = model.classes_[best_index]
    confidence = probabilities[best_index]

    return {
        "category": prediction,
        "confidence": round(float(confidence), 2)
    }


# Test the AI model
if __name__ == "__main__":

    print("AI Expense Categorization System")
    print("Model trained successfully!")

    while True:

        description = input(
            "\nEnter expense description (type exit to stop): "
        )

        if description.lower().strip() == "exit":
            break

        try:
            result = categorize_expense(description)

            print("Category:", result["category"])
            print("Confidence:", result["confidence"])

        except ValueError as error:
            print(error)