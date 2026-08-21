function Statistics({
    budget,
    totalSpent,
    remaining,
    expenses
}) {
    const percentageSpent =
        budget.amount > 0
            ? (totalSpent / budget.amount) * 100
            : 0;

    let status;

    if (percentageSpent > 100) {
        status = "🔴 Over Budget";
    } else if (percentageSpent >= 80) {
        status = "🟡 Getting Close";
    } else {
        status = "🟢 Healthy";
    }

    const largestExpense =
        expenses.length > 0
            ? Math.max(
                  ...expenses.map(
                      (expense) => expense.amount
                  )
              )
            : 0;

    const averageExpense =
        expenses.length > 0
            ? totalSpent / expenses.length
            : 0;

    const categoryTotals = expenses.reduce(
        (totals, expense) => {
            if (totals[expense.category]) {
                totals[expense.category] +=
                    expense.amount;
            } else {
                totals[expense.category] =
                    expense.amount;
            }

            return totals;
        },
        {}
    );

    const mostSpentCategory =
        Object.keys(categoryTotals).length > 0
            ? Object.entries(categoryTotals).sort(
                  (a, b) => b[1] - a[1]
              )[0][0]
            : "None";

    return (
        <div className="statistics">

            <div className="statistics-item">
                <span>Total Budget</span>

                <strong>
                    ${budget.amount.toFixed(2)}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Total Spent</span>

                <strong>
                    ${totalSpent.toFixed(2)}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Remaining</span>

                <strong>
                    ${remaining.toFixed(2)}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Number of Expenses</span>

                <strong>
                    {expenses.length}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Largest Expense</span>

                <strong>
                    ${largestExpense.toFixed(2)}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Average Expense</span>

                <strong>
                    ${averageExpense.toFixed(2)}
                </strong>
            </div>

            <div className="statistics-item">
                <span>Most Spent Category</span>

                <strong>
                    {mostSpentCategory}
                </strong>
            </div>

            <div className="statistics-item statistics-status">
                <span>Budget Status</span>

                <strong>
                    {status}
                </strong>
            </div>

        </div>
    );
}

export default Statistics;