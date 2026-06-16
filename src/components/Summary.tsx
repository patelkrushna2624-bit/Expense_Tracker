type Props = {
  totalIncome: number;
  totalExpense: number;
};

const Summary = ({ totalIncome, totalExpense }: Props) => {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white shadow-md rounded-3xl px-6 py-3">
        <p className=" text-green-600">Total Income</p>

        <p className="text-2xl font-bold text-green-600 ">₹{totalIncome}</p>
      </div>

      <div className="bg-white shadow-md rounded-3xl px-6 py-3">
        <p className="text-red-600">Total Expense</p>

        <p className="text-2xl font-bold text-red-600">₹{totalExpense}</p>
      </div>
    </div>
  );
};

export default Summary;
