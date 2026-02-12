

function Terrorists({ terrorists, value }) {

      //   {terrorists.filter((e) => {
      //   if (value === e.terrorists.name) {
      //   }
      //   console.log(value+'terrosit')
      // })}
      
  return (
    <table>
      <tr>
        {/* <th>imageUrl</th> */}
        <th>name</th>
        <th>organization</th>
        <th>attacks</th>
        <th>status</th>
        <th>Summary</th>
      </tr>
      {terrorists.map((e) => (
        <tr>
          <th>
            <img src={e.imageUrl} alt="" />
            {e.name}
          </th>
          {/* <th>{e.name}</th> */}
          <th>{e.organization}</th>
          <th>{e.attacksCount}</th>
          <th>{e.status}</th>
          <th>{e.relationToIsraelSummary}</th>
        </tr>
      ))}

    </table>
  );
}

export default Terrorists;
