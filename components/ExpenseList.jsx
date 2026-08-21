import { useState } from "react";

function ExpenseList({
    expenses,
    onDeleteExpense,
    onUpdateExpense
}) {
    const [editingId, setEditingId] = useState(null);
    const [editCategory, setEditCategory] =
        useState("");
    const [editAmount, setEditAmount] =
        useState("");
    const [editComment, setEditComment] =
        useState("");
    const [errors, setErrors] = useState([]);
    const [deleteConfirmationId, setDeleteConfirmationId] =
        useState(null);

    function startEditing(expense) {
        setEditingId(expense.id);
        setEditCategory(expense.category);
        setEditAmount(expense.amount);
        setEditComment(
            expense.comment || expense.description || ""
        );
        setErrors([]);
        setDeleteConfirmationId(null);
    }

    function cancelEditing() {
        setEditingId(null);
        setEditCategory("");
        setEditAmount("");
        setEditComment("");
        setErrors([]);
    }

    function saveEdit(expense) {
        const validationErrors = [];

        if (!editCategory) {
            validationErrors.push(
                "Please select a category."
            );
        }

        if (
            editAmount === "" ||
            editAmount === null ||
            editAmount === undefined
        ) {
            validationErrors.push(
                "Please enter an expense amount."
            );
        } else {
            const numericAmount = Number(editAmount);

            if (numericAmount < 0) {
                validationErrors.push(
                    "Expense amount cannot be negative."
                );
            } else if (numericAmount === 0) {
                validationErrors.push(
                    "Expense amount must be greater than 0."
                );
            } else if (
                !Number.isFinite(numericAmount)
            ) {
                validationErrors.push(
                    "Please enter a valid expense amount."
                );
            }
        }

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);

        onUpdateExpense({
            ...expense,
            category: editCategory,
            amount: Number(editAmount),
            comment: editComment
        });

        cancelEditing();
    }

    function handleDelete(expense) {
        setDeleteConfirmationId(expense.id);
    }

    function confirmDelete(expense) {
        onDeleteExpense(expense.id);
        setDeleteConfirmationId(null);
    }

    function cancelDelete() {
        setDeleteConfirmationId(null);
    }

    if (expenses.length === 0) {
        return (
            <div className="expense-list">
                <div className="empty-state">
                    <p>
                        No expenses yet.
                    </p>
                    <p>
                        Add your first expense above.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="expense-list">
            {expenses.map((expense) => (
                <div key={expense.id}>
                    <div className="expense-item">
                        {editingId === expense.id ? (
                            <div className="expense-edit-form">
                                <div className="expense-edit-field">
                                    <label>
                                        Category
                                    </label>

                                    <select
                                        value={editCategory}
                                        onChange={(event) => {
                                            setEditCategory(
                                                event.target.value
                                            );
                                            setErrors([]);
                                        }}
                                    >
                                        <option value="">
                                            Select Category
                                        </option>

                                        <option value="Food">
                                            Food
                                        </option>

                                        <option value="Transportation">
                                            Transportation
                                        </option>

                                        <option value="Entertainment">
                                            Entertainment
                                        </option>

                                        <option value="Bills">
                                            Bills
                                        </option>

                                        <option value="Shopping">
                                            Shopping
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>

                                <div className="expense-edit-field">
                                    <label>
                                        Amount
                                    </label>

                                    <input
                                        type="number"
                                        step="0.01"
                                        value={editAmount}
                                        onChange={(event) => {
                                            setEditAmount(
                                                event.target.value
                                            );
                                            setErrors([]);
                                        }}
                                    />
                                </div>

                                <div className="expense-edit-field">
                                    <label>
                                        Comment
                                    </label>

                                    <input
                                        type="text"
                                        value={editComment}
                                        onChange={(event) =>
                                            setEditComment(
                                                event.target.value
                                            )
                                        }
                                    />
                                </div>

                                {errors.length > 0 && (
                                    <div
                                        style={{
                                            color: "#dc2626",
                                            margin: "10px 0"
                                        }}
                                    >
                                        {errors.map(
                                            (error, index) => (
                                                <p
                                                    key={index}
                                                    style={{
                                                        margin:
                                                            "4px 0"
                                                    }}
                                                >
                                                    {error}
                                                </p>
                                            )
                                        )}
                                    </div>
                                )}

                                <div className="expense-actions">
                                    <button
                                        className="primary-button"
                                        onClick={() =>
                                            saveEdit(expense)
                                        }
                                    >
                                        Save
                                    </button>

                                    <button
                                        className="secondary-button"
                                        onClick={
                                            cancelEditing
                                        }
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="expense-details">
                                    <div className="expense-main-info">
                                        <strong>
                                            {expense.category}
                                        </strong>

                                        <strong>
                                            $
                                            {expense.amount.toFixed(
                                                2
                                            )}
                                        </strong>
                                    </div>

                                    {(expense.comment ||
                                        expense.description) && (
                                        <p className="expense-description">
                                            {expense.comment ||
                                                expense.description}
                                        </p>
                                    )}
                                </div>

                                <div className="expense-actions">
                                    <button
                                        className="secondary-button"
                                        onClick={() =>
                                            startEditing(
                                                expense
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="danger-button"
                                        onClick={() =>
                                            handleDelete(
                                                expense
                                            )
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {deleteConfirmationId ===
                        expense.id && (
                        <div className="confirmation">
                            <p>
                                Are you sure you want to
                                delete this expense?
                            </p>

                            <p>
                                This will permanently
                                delete the expense.
                            </p>

                            <button
                                className="danger-button"
                                onClick={() =>
                                    confirmDelete(
                                        expense
                                    )
                                }
                            >
                                Delete
                            </button>

                            <button
                                className="secondary-button"
                                onClick={cancelDelete}
                            >
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default ExpenseList;