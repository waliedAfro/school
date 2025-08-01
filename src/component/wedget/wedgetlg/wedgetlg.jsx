import "./wedgetlg.css";
import sara from "../../../assets/img/sara.jpg";
export default function WedgetLG() {
  const Button = ({ type }) => {
    return <button className={"wedgetlgstatus " + type}> {type} </button>;
  };

  return (
    <div className="wedgetlg">
      <h3 className="wedgetlgTitle">Latest Transaction </h3>
      <table className="wedgetlgTable">
        <thead>
          <tr className="wedgetlgTr">
            <th className="wedgetlgTh">Customer</th>
            <th className="wedgetlgTh">Date</th>
            <th className="wedgetlgTh">Amount</th>
            <th className="wedgetlgTh">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="wedgetlgTr">
            <td className="wedgetlgCustomerTd">
              <img src={sara} alt="Customer" className="wedgetlgImg" />
              <span className="wedgetlgCustomer">Amana Mukhtar</span>
            </td>
            <td className="wedgetlgDate">5 June 2024</td>
            <td className="wedgetlgAmount">$13.000</td>
            <td className="wedgetlgStatus">
              <Button type="Approve" />
            </td>
          </tr>

          <tr className="wedgetlgTr">
            <td className="wedgetlgCustomerTd">
              <img src={sara} alt="Customer" className="wedgetlgImg" />
              <span className="wedgetlgCustomer">Wafa Hassan</span>
            </td>
            <td className="wedgetlgDate">01 April 2024</td>
            <td className="wedgetlgAmount">$8.000</td>
            <td className="wedgetlgStatus">
              <Button type="Approve" />
            </td>
          </tr>

          <tr className="wedgetlgTr">
            <td className="wedgetlgCustomerTd">
              <img src={sara} alt="Customer" className="wedgetlgImg" />
              <span className="wedgetlgCustomer">Fatama Mubark</span>
            </td>
            <td className="wedgetlgDate">15 April 2024</td>
            <td className="wedgetlgAmount">$10.000</td>
            <td className="wedgetlgStatus">
              <Button type="Declined" />
            </td>
          </tr>

          <tr className="wedgetlgTr">
            <td className="wedgetlgCustomerTd">
              <img src={sara} alt="Customer" className="wedgetlgImg" />
              <span className="wedgetlgCustomer">Najla Mubark</span>
            </td>
            <td className="wedgetlgDate">25 April 2024</td>
            <td className="wedgetlgAmount">$30.000</td>
            <td className="wedgetlgStatus">
              <Button type="Pending" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
