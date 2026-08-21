import { useEffect, useRef, useState } from "react";
import "./App.css";
import BudgetForm from "./components/BudgetForm";
import BudgetSummary from "./components/BudgetSummary";
import CategorySummary from "./components/CategorySummary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Statistics from "./components/Statistics";

const DEFAULT_DISPLAY_SETTINGS = {
    statistics: true,
    budgetSummary: true,
    categories: true,
    expenses: true,
    history: true,
    showBars: true
};

function App() {
    const [budget, setBudget] = useState(() => {
        const savedBudget = localStorage.getItem("budget");
        return savedBudget
            ? JSON.parse(savedBudget)
            : null;
    });

    const [expenses, setExpenses] = useState(() => {
        const savedExpenses = localStorage.getItem("expenses");
        return savedExpenses
            ? JSON.parse(savedExpenses)
            : [];
    });

    const [budgetHistory, setBudgetHistory] = useState(() => {
        const savedHistory =
            localStorage.getItem("budgetHistory");
        return savedHistory
            ? JSON.parse(savedHistory)
            : [];
    });

    const [showCreateBudgetForm, setShowCreateBudgetForm] =
        useState(false);

    const [showFinishConfirmation, setShowFinishConfirmation] =
        useState(false);

    const [showDeleteBudgetConfirmation, setShowDeleteBudgetConfirmation] =
        useState(false);

    const [historyToDelete, setHistoryToDelete] =
        useState(null);

    const [openSections, setOpenSections] = useState({
        statistics: true,
        budgetSummary: true,
        categories: true,
        expenses: true,
        history: true
    });

    const [displaySettings, setDisplaySettings] = useState(() => {
        const savedSettings =
            localStorage.getItem("displaySettings");

        return savedSettings
            ? {
                ...DEFAULT_DISPLAY_SETTINGS,
                ...JSON.parse(savedSettings)
            }
            : DEFAULT_DISPLAY_SETTINGS;
    });

    const [settingsOpen, setSettingsOpen] =
        useState(false);

    const settingsRef = useRef(null);

    useEffect(() => {
        if (budget) {
            localStorage.setItem(
                "budget",
                JSON.stringify(budget)
            );
        } else {
            localStorage.removeItem("budget");
        }
    }, [budget]);

    useEffect(() => {
        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );
    }, [expenses]);

    useEffect(() => {
        localStorage.setItem(
            "budgetHistory",
            JSON.stringify(budgetHistory)
        );
    }, [budgetHistory]);

    useEffect(() => {
        localStorage.setItem(
            "displaySettings",
            JSON.stringify(displaySettings)
        );
    }, [displaySettings]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                settingsRef.current &&
                !settingsRef.current.contains(event.target)
            ) {
                setSettingsOpen(false);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    function toggleSection(section) {
        setOpenSections((previous) => ({
            ...previous,
            [section]: !previous[section]
        }));
    }

    function toggleDisplaySetting(setting) {
        setDisplaySettings((previous) => ({
            ...previous,
            [setting]: !previous[setting]
        }));
    }

    function resetDisplaySettings() {
        setDisplaySettings({
            ...DEFAULT_DISPLAY_SETTINGS
        });
    }

    function createBudget(newBudget) {
        setBudget(newBudget);
        setExpenses([]);
        setShowCreateBudgetForm(false);
    }

    function addExpense(newExpense) {
        const expense = {
            id: Date.now(),
            ...newExpense
        };

        setExpenses([
            ...expenses,
            expense
        ]);
    }

    function deleteExpense(id) {
        setExpenses(
            expenses.filter(
                (expense) =>
                    expense.id !== id
            )
        );
    }

    function updateExpense(updatedExpense) {
        setExpenses(
            expenses.map((expense) =>
                expense.id === updatedExpense.id
                    ? updatedExpense
                    : expense
            )
        );
    }

    function finishBudget() {
        const completedBudget = {
            ...budget,
            totalSpent: totalSpent,
            expenses: expenses,
            completedAt:
                new Date().toLocaleDateString()
        };

        setBudgetHistory([
            ...budgetHistory,
            completedBudget
        ]);

        setBudget(null);
        setExpenses([]);
        setShowFinishConfirmation(false);
        setSettingsOpen(false);
    }

    function deleteCurrentBudget() {
        setBudget(null);
        setExpenses([]);
        setShowDeleteBudgetConfirmation(false);
        setSettingsOpen(false);
    }

    function confirmHistoryDelete(index) {
        setHistoryToDelete(index);
    }

    function deleteHistoryItem() {
        setBudgetHistory(
            budgetHistory.filter(
                (_, index) =>
                    index !== historyToDelete
            )
        );

        setHistoryToDelete(null);
    }

    const totalSpent =
        expenses.reduce(
            (total, expense) =>
                total + expense.amount,
            0
        );

    const remaining =
        budget
            ? budget.amount - totalSpent
            : 0;

    const isOverBudget =
        remaining < 0;

    return (
        <div className="app">

            {/* Header */}
            <header className="app-header">
                <h1>
                    Mini Budget Tracker
                </h1>

                <p>
                    Track your spending and stay
                    on top of your budget.
                </p>
            </header>

            {/* No Active Budget */}
            {!budget && !showCreateBudgetForm && (
                <div className="create-budget-card">
                    <div className="create-budget-content">
                        <h2>
                            No Active Budget
                        </h2>

                        <p>
                            Create a budget to start
                            tracking your spending.
                        </p>

                        <button
                            className="primary-button create-budget-button"
                            onClick={() =>
                                setShowCreateBudgetForm(
                                    true
                                )
                            }
                        >
                            Create Budget
                        </button>
                    </div>
                </div>
            )}

            {/* Create Budget Form */}
            {!budget && showCreateBudgetForm && (
                <div className="create-budget-card">
                    <div className="card-header">
                        <h2>
                            Create Budget
                        </h2>

                        <button
                            className="secondary-button"
                            onClick={() =>
                                setShowCreateBudgetForm(
                                    false
                                )
                            }
                        >
                            Cancel
                        </button>
                    </div>

                    <BudgetForm
                        onCreateBudget={
                            createBudget
                        }
                    />
                </div>
            )}

            {/* Active Budget Dashboard */}
            {budget && (
                <>
                    {/* Active Budget Header */}
                    <div className="active-budget-header">
                        <div className="active-budget-title">
                            <h2>
                                {budget.name}
                            </h2>

                            <p>
                                {budget.timeframe}
                            </p>
                        </div>

                        <div
                            className="settings-wrapper"
                            ref={settingsRef}
                        >
                            <button
                                className="settings-button"
                                onClick={() =>
                                    setSettingsOpen(
                                        (previous) =>
                                            !previous
                                    )
                                }
                            >
                                ⚙ Display Settings
                                <span>
                                    {settingsOpen
                                        ? "▲"
                                        : "▼"}
                                </span>
                            </button>

                            {settingsOpen && (
                                <div className="settings-dropdown">
                                    <h3>
                                        Display Settings
                                    </h3>

                                    <div className="settings-group">
                                        <h4>
                                            Dashboard Sections
                                        </h4>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.statistics
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "statistics"
                                                    )
                                                }
                                            />
                                            Statistics
                                        </label>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.budgetSummary
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "budgetSummary"
                                                    )
                                                }
                                            />
                                            Budget Summary
                                        </label>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.categories
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "categories"
                                                    )
                                                }
                                            />
                                            Spending by Category
                                        </label>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.expenses
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "expenses"
                                                    )
                                                }
                                            />
                                            Expenses
                                        </label>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.history
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "history"
                                                    )
                                                }
                                            />
                                            Budget History
                                        </label>
                                    </div>

                                    <div className="settings-group">
                                        <h4>
                                            Visualization
                                        </h4>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    displaySettings.showBars
                                                }
                                                onChange={() =>
                                                    toggleDisplaySetting(
                                                        "showBars"
                                                    )
                                                }
                                            />
                                            Show spending bars
                                        </label>
                                    </div>

                                    <button
                                        className="reset-button"
                                        onClick={
                                            resetDisplaySettings
                                        }
                                    >
                                        Reset Preferences
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Statistics + Budget Summary */}
                    {(displaySettings.statistics ||
                        displaySettings.budgetSummary) && (
                        <div className="dashboard-grid">

                            {displaySettings.statistics && (
                                <div className="card">
                                    <div className="card-header">
                                        <h2>
                                            Statistics
                                        </h2>

                                        <button
                                            className="collapse-button"
                                            onClick={() =>
                                                toggleSection(
                                                    "statistics"
                                                )
                                            }
                                        >
                                            {
                                                openSections.statistics
                                                    ? "−"
                                                    : "+"
                                            }
                                        </button>
                                    </div>

                                    {openSections.statistics && (
                                        <Statistics
                                            budget={budget}
                                            totalSpent={
                                                totalSpent
                                            }
                                            remaining={
                                                remaining
                                            }
                                            expenses={
                                                expenses
                                            }
                                        />
                                    )}
                                </div>
                            )}

                            {displaySettings.budgetSummary && (
                                <div className="card">
                                    <div className="card-header">
                                        <h2>
                                            Budget Summary
                                        </h2>

                                        <button
                                            className="collapse-button"
                                            onClick={() =>
                                                toggleSection(
                                                    "budgetSummary"
                                                )
                                            }
                                        >
                                            {
                                                openSections.budgetSummary
                                                    ? "−"
                                                    : "+"
                                            }
                                        </button>
                                    </div>

                                    {openSections.budgetSummary && (
                                        <BudgetSummary
                                            budget={budget}
                                            totalSpent={
                                                totalSpent
                                            }
                                            remaining={
                                                remaining
                                            }
                                            isOverBudget={
                                                isOverBudget
                                            }
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Category Summary */}
                    {displaySettings.categories && (
                        <div className="card">
                            <div className="card-header">
                                <h2>
                                    Spending by Category
                                </h2>

                                <button
                                    className="collapse-button"
                                    onClick={() =>
                                        toggleSection(
                                            "categories"
                                        )
                                    }
                                >
                                    {
                                        openSections.categories
                                            ? "−"
                                            : "+"
                                    }
                                </button>
                            </div>

                            {openSections.categories && (
                                <CategorySummary
                                    expenses={expenses}
                                    showBars={
                                        displaySettings.showBars
                                    }
                                />
                            )}
                        </div>
                    )}

                    {/* Add Expense */}
                    <div className="card form-card">
                        <ExpenseForm
                            onAddExpense={
                                addExpense
                            }
                        />
                    </div>

                    {/* Expenses */}
                    {displaySettings.expenses && (
                        <div className="card">
                            <div className="card-header">
                                <h2>
                                    Expenses
                                </h2>

                                <button
                                    className="collapse-button"
                                    onClick={() =>
                                        toggleSection(
                                            "expenses"
                                        )
                                    }
                                >
                                    {
                                        openSections.expenses
                                            ? "−"
                                            : "+"
                                    }
                                </button>
                            </div>

                            {openSections.expenses && (
                                <ExpenseList
                                    expenses={expenses}
                                    onDeleteExpense={
                                        deleteExpense
                                    }
                                    onUpdateExpense={
                                        updateExpense
                                    }
                                />
                            )}
                        </div>
                    )}

                    {/* Core Budget Actions */}
                    <div className="action-buttons">
                        <button
                            className="finish-button"
                            onClick={() =>
                                setShowFinishConfirmation(
                                    true
                                )
                            }
                        >
                            Finish Budget
                        </button>

                        <button
                            className="danger-button"
                            onClick={() =>
                                setShowDeleteBudgetConfirmation(
                                    true
                                )
                            }
                        >
                            Delete Budget
                        </button>
                    </div>

                    {/* Finish Confirmation */}
                    {showFinishConfirmation && (
                        <div className="confirmation">
                            <p>
                                Are you sure you want
                                to finish this budget?
                            </p>

                            <p>
                                This will move the budget
                                to Budget History.
                            </p>

                            <button
                                className="finish-button"
                                onClick={
                                    finishBudget
                                }
                            >
                                Finish
                            </button>

                            <button
                                className="secondary-button"
                                onClick={() =>
                                    setShowFinishConfirmation(
                                        false
                                    )
                                }
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {/* Delete Confirmation */}
                    {showDeleteBudgetConfirmation && (
                        <div className="confirmation">
                            <p>
                                Are you sure you want
                                to delete this budget?
                            </p>

                            <p>
                                This will permanently
                                delete the budget and
                                all of its expenses.
                            </p>

                            <button
                                className="danger-button"
                                onClick={
                                    deleteCurrentBudget
                                }
                            >
                                Delete
                            </button>

                            <button
                                className="secondary-button"
                                onClick={() =>
                                    setShowDeleteBudgetConfirmation(
                                        false
                                    )
                                }
                            >
                                Cancel
                            </button>
                        </div>
                    )}
                </>
            )}

            {/* Budget History */}
            {displaySettings.history && (
                <div className="card">
                    <div className="card-header">
                        <h2>
                            Budget History
                        </h2>

                        <button
                            className="collapse-button"
                            onClick={() =>
                                toggleSection(
                                    "history"
                                )
                            }
                        >
                            {
                                openSections.history
                                    ? "−"
                                    : "+"
                            }
                        </button>
                    </div>

                    {openSections.history && (
                        budgetHistory.length === 0 ? (
                            <div className="empty-state">
                                <p>
                                    No completed budgets yet.
                                </p>

                                <p>
                                    Finish a budget to see
                                    it here.
                                </p>
                            </div>
                        ) : (
                            budgetHistory.map(
                                (historyItem, index) => (
                                    <div
                                        className="history-item"
                                        key={index}
                                    >
                                        <h3>
                                            {
                                                historyItem.name
                                            }
                                        </h3>

                                        <p>
                                            Timeframe:
                                            {" "}
                                            {
                                                historyItem.timeframe
                                            }
                                        </p>

                                        <p>
                                            Budget Amount: $
                                            {
                                                historyItem.amount
                                            }
                                        </p>

                                        <p>
                                            Total Spent: $
                                            {
                                                historyItem.totalSpent
                                            }
                                        </p>

                                        <p>
                                            Remaining: $
                                            {
                                                historyItem.amount -
                                                historyItem.totalSpent
                                            }
                                        </p>

                                        <p>
                                            Completed:
                                            {" "}
                                            {
                                                historyItem.completedAt
                                            }
                                        </p>

                                        <button
                                            className="danger-button"
                                            onClick={() =>
                                                confirmHistoryDelete(
                                                    index
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                        {historyToDelete ===
                                            index && (
                                            <div className="confirmation">
                                                <p>
                                                    Are you sure
                                                    you want to
                                                    delete this
                                                    budget from
                                                    history?
                                                </p>

                                                <button
                                                    className="danger-button"
                                                    onClick={
                                                        deleteHistoryItem
                                                    }
                                                >
                                                    Delete
                                                </button>

                                                <button
                                                    className="secondary-button"
                                                    onClick={() =>
                                                        setHistoryToDelete(
                                                            null
                                                        )
                                                    }
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )
                            )
                        )
                    )}
                </div>
            )}
        </div>
    );
}

export default App;