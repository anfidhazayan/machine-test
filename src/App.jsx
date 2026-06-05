import { useEffect, useState } from "react";
import API from "./services/api";
import TaxList from "./components/taxlist";
import "./App.css";
import useTaxStore  from "./store/taxStore";

export default function App() {
const { taxes, setTaxes } = useTaxStore();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingTax, setEditingTax] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  const [newTax, setNewTax] = useState({
    taxName: "",
    taxCode: "",
    taxType: "",
    taxRate: "",
    description: "",
    isActive: true,
  });

  const itemsPerPage = 5;

  const fetchTaxes = async () => {
    try {
      setLoading(true);

      const response = await API.get("/api/Tax/GetAllTaxes");

      setTaxes(response.data.data || []);
    } catch (error) {
      console.error("Error fetching taxes:", error);
      setTaxes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTaxes();
  }, []);

  const validateForm = () => {
    if (!newTax.taxName.trim()) {
      alert("Tax Name is required");
      return false;
    }

    if (!newTax.taxCode.trim()) {
      alert("Tax Code is required");
      return false;
    }

    if (!newTax.taxType.trim()) {
      alert("Tax Type is required");
      return false;
    }

    if (!newTax.taxRate) {
      alert("Tax Rate is required");
      return false;
    }

    return true;
  };

  const handleAddTax = async () => {
    if (!validateForm()) return;

    try {
      await API.post("/api/Tax/AddTax", newTax);

      alert("Tax added successfully");

      fetchTaxes();

      setNewTax({
        taxName: "",
        taxCode: "",
        taxType: "",
        taxRate: "",
        description: "",
        isActive: true,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add tax");
    }
  };

  const handleDeleteTax = async (taxId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this tax?"
    );

    if (!confirmDelete) return;

    try {
      await API.post("/api/Tax/DeleteTax", {
        taxId: taxId,
      });

      alert("Tax deleted successfully");

      fetchTaxes();
    } catch (error) {
      console.error(error);
      alert("Failed to delete tax");
    }
  };

  const filteredTaxes = taxes.filter(
    (tax) =>
      tax.taxName?.toLowerCase().includes(search.toLowerCase()) ||
      tax.taxCode?.toLowerCase().includes(search.toLowerCase())
  );
  const sortedTaxes = [...filteredTaxes].sort((a, b) => {
  if (sortOrder === "asc") {
    return a.taxName.localeCompare(b.taxName);
  }
  return b.taxName.localeCompare(a.taxName);
});

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

 const currentTaxes = sortedTaxes.slice(
  firstIndex,
  lastIndex
);
  const totalPages =
    Math.ceil(filteredTaxes.length / itemsPerPage) || 1;
    
const handleEditClick = (tax) => {
  setEditingTax(tax);

  setNewTax({
    taxName: tax.taxName,
    taxCode: tax.taxCode,
    taxType: tax.taxType,
    taxRate: tax.taxRate,
    description: tax.description,
    isActive: tax.isActive,
  });
};

const handleUpdateTax = async () => {
  if (!validateForm()) return;

  try {
    await API.post("/api/Tax/UpdateTax", {
      taxId: editingTax.taxId,
      taxName: newTax.taxName,
      taxCode: newTax.taxCode,
      taxType: newTax.taxType,
      taxRate: newTax.taxRate,
      description: newTax.description,
      isActive: newTax.isActive,
    });

    alert("Tax updated successfully");

    fetchTaxes();

    setEditingTax(null);

    setNewTax({
      taxName: "",
      taxCode: "",
      taxType: "",
      taxRate: "",
      description: "",
      isActive: true,
    });
  } catch (error) {
    console.error(error);
  }
};
  return (
    <div className="container">
      <h1 className="title">Tax Manager</h1>

      <div className="form-container">
        <input
          placeholder="Tax Name"
          value={newTax.taxName}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              taxName: e.target.value,
            })
          }
        />

        <input
          placeholder="Tax Code"
          value={newTax.taxCode}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              taxCode: e.target.value,
            })
          }
        />

        <input
          placeholder="Tax Type"
          value={newTax.taxType}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              taxType: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Tax Rate"
          value={newTax.taxRate}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              taxRate: e.target.value,
            })
          }
        />

        <input
          placeholder="Description"
          value={newTax.description}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              description: e.target.value,
            })
          }
        />

        <select
          value={newTax.isActive}
          onChange={(e) =>
            setNewTax({
              ...newTax,
              isActive: e.target.value === "true",
            })
          }
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

  <button
  className="primary-btn"
  onClick={
    editingTax
      ? handleUpdateTax
      : handleAddTax
  }
>
  {editingTax ? "Update Tax" : "Add Tax"}
</button>
      </div>

     
<div style={{ display: "flex", gap: "10px" }}>
  <input
    className="search-box"
    type="text"
    placeholder="Search by Tax Name or Tax Code"
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      setCurrentPage(1);
    }}
  />

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="asc">A - Z</option>
    <option value="desc">Z - A</option>
  </select>
</div>

      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <>
          <p>Total Records: {filteredTaxes.length}</p>

          <TaxList
            taxes={currentTaxes}
            onDelete={handleDeleteTax}
            onEdit={handleEditClick}
          />

          <div 
            style={{
              marginTop: "20px",
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
