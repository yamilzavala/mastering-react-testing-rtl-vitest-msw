import ItemCard from './ItemCard';
import { type Item } from '../utils';

type ListProps = {
    items: Item[];
    onDelete: (id: string) => void;
}

const List = ({items, onDelete}: ListProps) => {

  return (
    <section className='mt-8'>
        <h2 className='text-xl font-semibold mb-2'>Flow Board</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {items.map(item => (
                <ItemCard key={item.id} item={item} onDelete={onDelete}/>
            ))}
        </div>
    </section>
  )
}

export default List