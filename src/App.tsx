import Header from "./components/Header";
import Balance from "./components/Balance";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import DeleteModal from "./components/DeleteModal";
import { useEffect, useState } from "react";

type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: string;
  date: string;
};

const App = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedTransactions = localStorage.getItem("transactions");

    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

   const [showModal, setShowModal] = useState(false);
  const [selectId, setSelectId] = useState<number | null>(null);
  const [deleteAll, setDeleteAll] = useState(false);

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-1">
        <Header />

        <Balance totalBalance={totalBalance} />

        <Summary totalIncome={totalIncome}
         totalExpense={totalExpense}
          />

        <div className="flex flex-col mt-5 md:flex-row gap-6 items-start">
          <div className=" w-full md:w-[34%]">
            <TransactionForm setTransactions={setTransactions} />
          </div>

          <div className="w-full  md:w-[66%] min-h-0">
            <TransactionList
              transactions={transactions}
              setShowModal={setShowModal}
              setSelectId={setSelectId}
              setDeleteAll={setDeleteAll}
            />
          </div>
        </div>

        {showModal && (
          <DeleteModal
            onClose={() => setShowModal(false)}
            onDelete={() => {
              if (deleteAll) {
                setTransactions([]);
              } else {
                setTransactions(transactions.filter((t) => t.id !== selectId));
              }
              setShowModal(false);
              setDeleteAll(false);
              setSelectId(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default App;
