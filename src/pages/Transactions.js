import React, { useEffect, useState } from 'react';
import api from '../utils/api';

const Transactions = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const fetchTransactions = async (pageNum) => {
    const res = await api.get(`/transactions?page=${pageNum}`);
    // Asumsi format API: { data: [...], last_page: 10 }
    setData(res.data.data);
    setLastPage(res.data.last_page);
  };

  useEffect(() => { fetchTransactions(page); }, [page]);

  return (
    <div>
      <h2>Data Transaksi</h2>
      <table>
        <thead>
          <tr>
            <th>ID / Invoice</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map(t => (
            <tr key={t.id}>
              <td>{t.invoice_no || t.id}</td>
              <td>Rp {t.total_amount.toLocaleString()}</td>
              <td>{t.status}</td>
              <td>{new Date(t.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span> Page {page} of {lastPage} </span>
        <button disabled={page === lastPage} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
};
