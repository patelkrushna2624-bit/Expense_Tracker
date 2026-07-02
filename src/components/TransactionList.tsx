import { FaTrash, FaWallet } from "react-icons/fa";

type Props = {
  transactions: any[]; 
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectId: React.Dispatch<React.SetStateAction<number | null>>;
  setDeleteAll: React.Dispatch<React.SetStateAction<boolean>>;
};

const TransactionList = ({ transactions,setShowModal,setSelectId, setDeleteAll }: Props) => {

if(transactions.length === 0){
  return(
    <div className="bg-white rounded-2xl shadow-md p-10 text-center">
      <h3 className="text-lg font-semibold">
        No transactions yet
      </h3>
      <p className="text-gray-500">
        Add your first transaction!
      </p>
    </div>
  );
}

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4  border-gray-200 border-b">
        <h2 className="text-xl font-semibold">Transaction History</h2>

        <button className="bg-red-100 p-3 rounded-xl active:bg-red-300"
        onClick={() => {
          setDeleteAll(true);
          setShowModal(true)
        }}
         >

          <FaTrash className="text-red-500 text-lg " />
        </button>
      </div>

      <div className="h-[300px] overflow-y-auto">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between px-6 py-3 border-b"
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-4 rounded-full ${
                  transaction.type === "income" ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <FaWallet
                  className={` text-sm ${
                    transaction.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                />
              </div>

              <div>
                <h3 className="font-semibold ">{transaction.title}</h3>
                <p className="text-gray-500">{transaction.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className={` font-semibold 
              ${
                transaction.type === "income"
                  ? "text-green-500"
                  : "text-red-500"
              } `}
              >
                {transaction.type === "income" ? "+" : "-"}₹{transaction.amount}
              </span>

              <button className="bg-red-100 p-2 active:bg-red-300 rounded-xl"
              onClick={() => {
                setSelectId(transaction.id);
                setShowModal(true)}}
              >
                <FaTrash className="text-red-500 cursor-pointer" />
              </button>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
};

export default TransactionList;
