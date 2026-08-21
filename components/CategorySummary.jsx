function CategorySummary({
    expenses,
    showBars
}) {
    const totalSpent = expenses.reduce(
        (total, expense) =>
            total + expense.amount,
        0
    );

    const categoryTotals = expenses.reduce(
        (totals, expense) => {
            if (totals[expense.category]) {
                totals[expense.category] += expense.amount;
            } else {
                totals[expense.category] = expense.amount;
            }

            return totals;
        },
        {}
    );

    const categoryColors = {
        Food: "#4CAF50",
        Transportation: "#2196F3",
        Entertainment: "#9C27B0",
        Bills: "#FF9800",
        Shopping: "#F44336",
        Other: "#607D8B"
    };

    return (
        <div className="category-summary">

            {expenses.length === 0 ? (

                <div className="empty-state">

                    <p>
                        No expenses yet.
                    </p>

                    <p>
                        Add an expense to see your
                        spending breakdown.
                    </p>

                </div>

            ) : (

                <div className="category-list">

                    {Object.entries(categoryTotals).map(
                        ([category, total]) => {

                            const percentage =
                                totalSpent > 0
                                    ? (total / totalSpent) * 100
                                    : 0;

                            const barColor =
                                categoryColors[category] ||
                                "#607D8B";

                            return (
                                <div
                                    className="category-item"
                                    key={category}
                                >

                                    <div className="category-info">

                                        <span className="category-name">
                                            {category}
                                        </span>

                                        <span className="category-amount">
                                            ${total.toFixed(2)}
                                        </span>

                                        <span className="category-percentage">
                                            {percentage.toFixed(1)}%
                                        </span>

                                    </div>

                                    {showBars && (
                                        <div className="category-bar">
                                            <div
                                                className="category-bar-fill"
                                                style={{
                                                    width: `${Math.min(
                                                        percentage,
                                                        100
                                                    )}%`,
                                                    backgroundColor:
                                                        barColor
                                                }}
                                            />
                                        </div>
                                    )}

                                </div>
                            );
                        }
                    )}

                </div>
            )}

        </div>
    );
}

export default CategorySummary;