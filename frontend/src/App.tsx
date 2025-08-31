import Navigation from "./components/Navigation.tsx";
import BooksList from "./components/book/BooksList.tsx";
import {layoutProperties} from "./layout/layout.ts";
import EditBook from "./components/book/EditBook.tsx";
import Backdrop from "./components/Backdrop.tsx";

function App() {
    return (
        <main className={'text-neutral-200'}>
            <Navigation/>
            <div
                className={`mt-18 md:max-w-7xl w-full mx-auto ${layoutProperties.verticalPadding.large} ${layoutProperties.padding.large}`}>
                <BooksList/>
            </div>
            <EditBook/>
            <Backdrop/>
        </main>
    )
}

export default App
