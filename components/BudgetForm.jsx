import { useState } from "react";

function BudgetForm({ onCreateBudget }) {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [timeframe, setTimeframe] = useState("Weekly");
    const [errors, setErrors] = useState([]);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [showTimeframeDropdown, setShowTimeframeDropdown] = useState(false);

    const timeframeOptions = [
        "Daily",
        "Weekly",
        "Monthly",
        "Yearly"
    ];

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = [];
        const trimmedName = name.trim();

        if (trimmedName === "") {
            validationErrors.push(
                "Please enter a budget name."
            );
        }

        if (amount.trim() === "") {
            validationErrors.push(
                "Please enter a budget amount."
            );
        } else {
            const numericAmount = Number(amount);

            if (numericAmount < 0) {
                validationErrors.push(
                    "Budget amount cannot be negative."
                );
            } else if (numericAmount === 0) {
                validationErrors.push(
                    "Budget amount must be greater than 0."
                );
            } else if (!Number.isFinite(numericAmount)) {
                validationErrors.push(
                    "Please enter a valid budget amount."
                );
            }
        }

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);
        setShowConfirmation(true);
        setShowTimeframeDropdown(false);
    }

    function confirmCreateBudget() {
        onCreateBudget({
            name: name.trim(),
            amount: Number(amount),
            timeframe: timeframe,
            currency: "USD"
        });

        setName("");
        setAmount("");
        setTimeframe("Weekly");
        setShowConfirmation(false);
        setShowTimeframeDropdown(false);
    }

    function cancelConfirmation() {
        setShowConfirmation(false);
    }

    function handleNameChange(event) {
        setName(event.target.value);

        if (errors.length > 0) {
            setErrors([]);
        }
    }

    function handleAmountChange(event) {
        setAmount(event.target.value);

        if (errors.length > 0) {
            setErrors([]);
        }
    }

    function handleTimeframeSelect(option) {
        setTimeframe(option);
        setShowTimeframeDropdown(false);
    }

    return (
        <form className="budget-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Budget name"
                value={name}
                onChange={handleNameChange}
            />

            <input
                type="number"
                placeholder="Budget amount"
                value={amount}
                onChange={handleAmountChange}
            />

            <div className="budget-timeframe-wrapper">
                <button
                    type="button"
                    className="budget-timeframe-select"
                    onClick={() =>
                        setShowTimeframeDropdown(
                            !showTimeframeDropdown
                        )
                    }
                    aria-haspopup="listbox"
                    aria-expanded={showTimeframeDropdown}
                >
                    <span>{timeframe}</span>
                    <span className="budget-timeframe-arrow">
                        {showTimeframeDropdown ? "▲" : "▼"}
                    </span>
                </button>

                {showTimeframeDropdown && (
                    <div
                        className="budget-timeframe-dropdown"
                        role="listbox"
                    >
                        {timeframeOptions.map((option) => (
                            <button
                                key={option}
                                type="button"
                                className={`budget-timeframe-option ${
                                    timeframe === option
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() =>
                                    handleTimeframeSelect(option)
                                }
                                role="option"
                                aria-selected={
                                    timeframe === option
                                }
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {errors.length > 0 && (
                <div
                    style={{
                        color: "#dc2626",
                        margin: "10px 0"
                    }}
                >
                    {errors.map((error, index) => (
                        <p
                            key={index}
                            style={{
                                margin: "4px 0"
                            }}
                        >
                            {error}
                        </p>
                    ))}
                </div>
            )}

            {showConfirmation && (
                <div className="confirmation">
                    <p>
                        Budget details cannot be changed after
                        creation.
                    </p>

                    <p>
                        Please make sure the budget name, amount,
                        and timeframe are correct before
                        continuing.
                    </p>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={confirmCreateBudget}
                    >
                        Create Budget
                    </button>

                    <button
                        type="button"
                        className="secondary-button"
                        onClick={cancelConfirmation}
                    >
                        Cancel
                    </button>
                </div>
            )}

            {!showConfirmation && (
                <button
                    type="submit"
                    className="create-budget-button"
                >
                    Create Budget
                </button>
            )}
        </form>
    );
}

export default BudgetForm;