function Dashboard() {

  const isLoggedIn = true;

  if(!isLoggedIn){
    return <h2>Please Login First</h2>
  }

  return (
    <div>
      <h2>Dashboard Page</h2>
      <p>This is protected page</p>
    </div>
  );
}

export default Dashboard;