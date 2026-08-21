function BudgetSummary({
    budget,
    totalSpent,
    remaining,
    isOverBudget
}) {
    const percentageSpent =
        budget.amount > 0
            ? (totalSpent / budget.amount) * 100
            : 0;

    const progressPercentage =
        Math.min(percentageSpent, 100);

    return (
        <div className="budget-summary">

            <p>
                Budget: ${budget.amount.toFixed(2)}
            </p>

            <p>
                Spent: ${totalSpent.toFixed(2)}
            </p>

            <p>
                Remaining: ${remaining.toFixed(2)}
            </p>

            <div className="budget-progress-section">

                <div className="budget-progress-header">
                    <span>
                        Budget Progress
                    </span>

                    <span>
                        {percentageSpent.toFixed(1)}%
                    </span>
                </div>

                <div className="budget-progress-bar">
                    <div
                        className="budget-progress-fill"
                        style={{
                            width: `${progressPercentage}%`
                        }}
                    />
                </div>

            </div>

            {isOverBudget ? (
                <p>
                    Status: Over Budget
                </p>
            ) : (
                <p>
                    Status: Within Budget
                </p>
            )}

        </div>
    );
}

export default BudgetSummary;