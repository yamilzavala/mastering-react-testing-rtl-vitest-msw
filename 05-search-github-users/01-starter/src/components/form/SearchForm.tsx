import { useState } from 'react'
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

type SearchFormProps = {
    userName: string;
    setUserName: React.Dispatch<React.SetStateAction<string>>;
}

const SearchForm = ({ userName, setUserName }: SearchFormProps) => {
    const [text, setText] = useState(userName)
    const {toast} = useToast()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(!text) {
            toast({
                description: 'Please enter a valid username',
            })
            return;
        }
        setUserName(text)
    }
    return (
        <form className='flex items-center gap-x-2 w-full lg:w-1/3 mb-8' onSubmit={handleSubmit}>
            <Label htmlFor="search">Search</Label>
            <Input name='search' type="text" id='search' value={text} onChange={e => setText(e.target.value)} placeholder='Search Github User...' className='flex-grow bg-background'/>
            <Button type='submit'>Search</Button>
        </form>
    )
}

export default SearchForm