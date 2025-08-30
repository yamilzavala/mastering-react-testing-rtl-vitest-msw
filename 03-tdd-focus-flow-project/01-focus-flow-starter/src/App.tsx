import Form from "./components/Form";
import List from "./components/List";
import {useFlowManager} from './utils'

function Home() {
  const {items, handleAddItem, handleDeleteItem} = useFlowManager()

  return (
    <div className='p-8'>
      <h1 className='font-bold text-2xl'>Focus Flow</h1>
      <Form onSubmit={handleAddItem} />
      <List items={items} onDelete={handleDeleteItem} />
    </div>
  );
}
export default Home;
