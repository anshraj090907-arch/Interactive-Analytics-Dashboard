const DataTable = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th>ID</th>
            <th>Customer</th>
            <th>Revenue</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr
              key={item.id}
              className="text-center border-b"
            >
              <td>{item.id}</td>
              <td>{item.customer}</td>
              <td>${item.revenue}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;