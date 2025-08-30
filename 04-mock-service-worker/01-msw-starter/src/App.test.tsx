import {render, screen, within, logRoles} from '@testing-library/react'
import App from './App'
import userEvent from '@testing-library/user-event'
import { getFormElements } from './components/Form.test'
import { posts, getErrorHandler, createErrorHandler, deleteErrorHandler, updateErrorHandler } from './mocks/handlers'
import server from './mocks/server'


describe('App component', () => {
    const user = userEvent.setup();
    
    test('render App component', () => {
        const {container} = render(<App />)
        logRoles(container)

        expect(screen.getByText(/posts manager/i)).toBeInTheDocument()
    })

    test('fetches posts on mount', async () => {
        render(<App />)
        expect(await screen.findByText(/first post/i)).toBeInTheDocument()
        expect(await screen.findByText(/second post/i)).toBeInTheDocument()
    })

    test('add new post', async () => {
        render(<App />)
        const {titleInput, submitBtn} = getFormElements()
        await user.type(titleInput, 'five post')
        await user.click(submitBtn)
        expect(await screen.findByText(/five post/i)).toBeInTheDocument()
    })

    test('update post', async () => {
        render(<App />) 
        const likeBtn = await screen.findByRole('button', {name: `👍 ${posts[0].likes}`})
        await user.click(likeBtn)
        expect(likeBtn).toBeInTheDocument()        
    })

    test('delete post', async () => {
        render(<App />) 
        const allPosts = await screen.findAllByRole('article');
        expect(allPosts).toHaveLength(3);
        const firstPost = allPosts[0];
        const deleteBtn = within(firstPost).getByRole('button', {name: /delete/i});
        await user.click(deleteBtn)
        expect(await screen.queryByText(/first post/i)).not.toBeInTheDocument()    
        const allPostsAfterDelete = await screen.findAllByRole('article'); 
        expect(allPostsAfterDelete).toHaveLength(2);   
    })

    //error tests
    test('get error test', async () => {
        server.use(...getErrorHandler);
        render(<App />)
        expect(await screen.findByText(/failed to fetch posts/i)).toBeInTheDocument()
    })

    test('post error test', async () => {
        server.use(...createErrorHandler);
        render(<App />)
        const {titleInput, submitBtn} = getFormElements()
        await user.type(titleInput, 'five post')
        await user.click(submitBtn)
        expect(await screen.findByText(/failed to create posts/i)).toBeInTheDocument()
    })

    test('update error test', async () => {
        server.use(...updateErrorHandler);
        render(<App />)
        const likeBtn = await screen.findByRole('button', {name: `👍 ${posts[0].likes}`})
        await user.click(likeBtn)
        expect(await screen.findByText(/failed to update posts/i)).toBeInTheDocument()
    })

    test('delete error test', async () => {
        server.use(...deleteErrorHandler);
        render(<App />)
        const allPosts = await screen.findAllByRole('article');
        const firstPost = allPosts[0];
        const deleteBtn = within(firstPost).getByRole('button', {name: /delete/i});
        await user.click(deleteBtn)
        expect(await screen.findByText(/failed to delete posts/i)).toBeInTheDocument()
    })

})