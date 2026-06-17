'use client'

export type Client = {
  id: string;
  name: string;
}

type ClientCardProps = {
    client: Client
}

const ClientCard = ( { client } : ClientCardProps ) => {
    return(
    <div style={{padding: 16}}>
        <h5>{client.name}</h5>
    </div>);
}

export default ClientCard;