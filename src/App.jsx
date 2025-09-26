import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
    Main,
    Oauth,
    Streaming,
    Artist,
    ArtistInfo,
    Genre,
    LatestMusic,
    Top100,
    Mymusic,
    Magazine,
    Goods,
    GoodsDetail,
    Cart,
} from './page';
import Layout from './common/Layout';
import './styled/reset.scss';
import Mymusic_Access from './component/mymusic/access/Mymusic_Access';
import Search from './page/search';

const App = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Main />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
};
export default App;
