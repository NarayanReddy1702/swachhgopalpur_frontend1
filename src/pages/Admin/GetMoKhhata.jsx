import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { useGetDataStore } from "../../store/useGetDataStore";

const GetMokhata = () => {
  const { moKhataData, getMokhataData, loading, updateMoKhata } =
    useGetDataStore();
  const [selectedRow, setSelectedRow] = useState(null);

  useEffect(() => {
    getMokhataData();
  }, [getMokhataData]);

  // Update function that calculates Stock automatically
  const handleUpdate = (id, data) => {
    const generation = Number(data.moKhataGeneration) || 0;
    const sold = Number(data.sold) || 0;

    const updatedData = {
      ...data,
      sold, // store sold properly
      moKhataStock: generation - sold, // calculate stock dynamically
    };

    updateMoKhata(id, JSON.stringify(updatedData));

    // Refresh data after update
    setTimeout(() => getMokhataData(), 500);
  };

  const tableColumns = [
    { name: "supervisorName", label: "Supervisor Name" },
    { name: "contactNumber", label: "Contact Number" },
    { name: "dateTime", label: "Date and Time" },
    { name: "moKhataGeneration", label: "Generation" },
    { name: "moKhataStock", label: "Stock" },
    { name: "sold", label: "Sold", width: "10%" },
  ];

  return (
    <AdminLayout
      userRole="citizen"
      tableName="Mo Khhata Entry"
      tableColumns={tableColumns}
      tableRows={moKhataData}
      loading={loading}
      setSelectedRow={setSelectedRow}
      rawUpdate={handleUpdate}
    />
  );
};

export default GetMokhata;
