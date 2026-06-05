function TaxList({ taxes, onDelete, onEdit }) {
  return (
    <table className="tax-table">
      <thead>
        <tr>
          <th>Tax Name</th>
          <th>Tax Code</th>
          <th>Tax Type</th>
          <th>Tax Rate</th>
          <th>Description</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {taxes.length === 0 ? (
          <tr>
            <td colSpan="7">No Records Found</td>
          </tr>
        ) : (
          taxes.map((tax) => (
            <tr key={tax.taxId}>
              <td>{tax.taxName}</td>
              <td>{tax.taxCode}</td>
              <td>{tax.taxType}</td>
              <td>{tax.taxRate}%</td>
              <td>{tax.description}</td>

              <td>
                <span
                  className={
                    tax.isActive
                      ? "active-badge"
                      : "inactive-badge"
                  }
                >
                  {tax.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => onEdit(tax)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(tax.taxId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default TaxList;