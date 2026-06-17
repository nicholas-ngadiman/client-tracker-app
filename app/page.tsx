'use client'

import ClientCard, { Client } from "./components/clientcard";
import Stopwatch from "./components/Stopwatch";
import styles from "./page.module.css";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/clients/"

const Home = () => {
  const [data, setData] = useState<Client[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        };
        setData(await response.json());
      } catch (error) {
        setError(`Failed to fetch data: ${error}`)
      } finally {
        setLoading(false);
      }
    };
    getClients();
  }, [])

  useEffect(() => {
    console.log("data updated:", data);
  }, [data]);
  
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Stopwatch />
        <div>
          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}
          {data && data.map(client => (
            <ClientCard key={client.id} client={client}/>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
