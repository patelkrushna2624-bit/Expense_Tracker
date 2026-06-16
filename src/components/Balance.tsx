type Props ={
  totalBalance: number;
};

const Balance = ({totalBalance}: Props) => {
  return (
    <div className="bg-white shadow-lg rounded-3xl px-7 py-4 mb-3">
      <p className="text-gray-700 text-lg">Total Balance</p>

      <h1 className="font-bold text-2xl">₹{totalBalance.toLocaleString()}</h1>

      <p className="text-gray-700 mt-1">Keep tracking your expenses!</p>
       </div>
  );
};

export default Balance;
