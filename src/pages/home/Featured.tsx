import Grid from '@ui/Grid';

// misc
import { useStoreContext } from '@stores/StoreContext';
import { Reports, ReportsList } from '@components/home/featured/Reports';
import { People, PeopleMore } from '@components/home/featured/People';
import HomeFeaturedSkeleton from '@skeleton/Home_Featured';
import Profile from '@components/home/featured/Profile';
import Events from '@components/home/featured/Events';
import Foods from '@components/home/featured/Foods';
import Race from '@components/home/featured/Race';
import Travel from '@components/home/featured/Travel';
import Alerts from '@components/home/featured/Alerts';
import SalesProfits from '@components/home/featured/SalesProfits';

// styles
import '@assets/home/featured.css';

export default function () {
    const { api } = useStoreContext();
    const homeFeatured = api?.home_featured;

    if (!homeFeatured) return <HomeFeaturedSkeleton />

    const reports = homeFeatured?.reports;
    const reportsList = homeFeatured?.reportsList;

    return (
        <Grid.Template fluid='sm' size={{ rows: 3, cols: 12}} md={{ rows: 5, cols: 2 }} sm={{ rows: 7 }} rowsHeight={405}>
            <Grid.Item lg={{ xEnd: 3 }} pos={{ xStart: 1, xEnd: 4 }} md={{ xEnd: 2 }}>
                {homeFeatured?.profile && <Profile />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 3, xEnd: 6 }} pos={{ xStart: 4, xEnd: 8 }} md={{ xStart: 2, xEnd: -1 }}>
                {(reports?.l && reports?.r) && <Reports />}
                {(reportsList?.delayed && reportsList?.paused) && <ReportsList />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 6, xEnd: 9 }} pos={{ xStart: 8, xEnd: -1 }} md={{ xStart: 1, xEnd: 2 }}>
                {homeFeatured?.people?.list && <People />}
                {homeFeatured?.peopleMore?.list && <PeopleMore />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 9, xEnd: -1 }} pos={{ xStart: 1, xEnd: 5 }} md={{ xStart: 2, xEnd: -1 }}>
                {homeFeatured?.calendar && <Events />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 1, xEnd: 9 }} pos={{ xStart: 5, xEnd: -1 }} md={{ xStart: 1, xEnd: -1 }}>
                {homeFeatured?.travel && <Travel />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 9, xEnd: -1 }} pos={{ xStart: 1, xEnd: 5 }} md={{ xStart: 1, xEnd: 2 }}>
                {homeFeatured?.alerts && <Alerts />}
                {homeFeatured?.foods && <Foods />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 1, xEnd: 9 }} pos={{ xStart: 5, xEnd: -1 }} md={{ xStart: 2, xEnd: -1 }}>
                {homeFeatured?.salesProfits && <SalesProfits />}
            </Grid.Item>
            <Grid.Item lg={{ xStart: 9, xEnd: -1 }} pos={{ xStart: 1, xEnd: 5 }} md={{ xStart: 1, xEnd: 2 }}>
                {homeFeatured?.race && <Race />}
            </Grid.Item>
        </Grid.Template>
    )
}