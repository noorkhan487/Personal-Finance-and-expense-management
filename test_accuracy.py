from categorization import categorize_expense
from sklearn.metrics import accuracy_score

# Test data
test_data = [
    ("pizza for lunch", "Food"),
    ("fresh vegetables", "Food"),
    ("uber cab ride", "Transportation"),
    ("metro ticket", "Transportation"),
    ("new shoes", "Shopping"),
    ("buy a laptop", "Shopping"),
    ("electricity payment", "Bills"),
    ("wifi recharge", "Bills"),
    ("watching a movie", "Entertainment"),
    ("music subscription", "Entertainment"),
    ("school admission fees", "Education"),
    ("buy notebooks for class", "Education"),
    ("charity donation", "Other"),
    ("personal miscellaneous payment", "Other")
]

actual = []
predicted = []

for description, correct_category in test_data:
    result = categorize_expense(description)

    actual.append(correct_category)
    predicted.append(result["category"])

    print("Expense:", description)
    print("Expected:", correct_category)
    print("Predicted:", result["category"])
    print()

accuracy = accuracy_score(actual, predicted)

print("Model Accuracy:", round(accuracy * 100, 2), "%")