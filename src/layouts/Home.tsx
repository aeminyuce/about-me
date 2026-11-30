import { Outlet } from 'react-router';
import Grid from '@ui/Grid';

// misc
import { useStoreContext } from '@stores/StoreContext';
import HomeSkeleton from '@skeleton/Home';
import Header from '@components/common/Header';
import BgBubbles from '@components/common/BgBubbles';
import Footer from '@components/common/Footer';
import MyFocus from '@components/home/MyFocus';
import HomeProfile from '@components/home/HomeProfile';
import HomeNav from '@components/home/HomeNav';

// styles
import '@assets/home.css';

export default function () {
    const { api } = useStoreContext();
    const home = api?.home;

    return (
        <>
        {/* header */}
        <Header />

        {/* main */}
        <Grid.Container as='main' aria-label='Main site content' noGutter='all'>
            {!home ?
                <HomeSkeleton />
                :
                <>
                <Grid.Container as='div' fixed='wide'>

                    {/* about me */}
                    {home?.aboutMe &&
                        <>
                        <HomeProfile />
                        <MyFocus />
                        </>
                    }

                </Grid.Container>

                {/* nav */}
                {home?.nav && <HomeNav />}
                </>
            }

            <Grid.Container as='div' fixed='wide'>

                {/* home contents */}
                <Outlet />

            </Grid.Container>

            {/* bg */}
            <BgBubbles />

        </Grid.Container>

        {/* footer */}
        <Footer />
        </>
    )
}