import { Outlet } from 'react-router';
import Grid from '@ui/Grid';
import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';
import Header from '@components/common/Header';
import Footer from '@components/common/Footer';
import LabMenu from '@components/lab/Menu';

// styles
import '@assets/lab.css';

export default function () {
    const { api } = useStoreContext();

    return (
        <>
        {/* header */}
        <Header />

        {/* main */}
        <Grid.Container as='main' aria-label='Main site content' noGutter='all'>
            <Grid.Container as='div' fixed='wide'>

                <Grid.Template rightSide={272} fluid='md' vAlignItems='t'>
                    <Item as='div' className='lab-content ui-p-30-v'>

                        {/* contents */}
                        <Outlet />

                    </Item>

                    {/* menu */}
                    {api?.lab?.menu &&
                        <LabMenu />
                    }
                </Grid.Template>

            </Grid.Container>
        </Grid.Container>

        {/* footer */}
        <Footer />
        </>
    )
}