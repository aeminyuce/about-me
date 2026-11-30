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
            <Grid.Item lg={{ colEnd: 3 }} pos={{ colStart: 1, colEnd: 4 }} md={{ colEnd: 2 }}>
                {homeFeatured?.profile && <Profile />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 3, colEnd: 6 }} pos={{ colStart: 4, colEnd: 8 }} md={{ colStart: 2, colEnd: -1 }}>
                {(reports?.l && reports?.r) && <Reports />}
                {(reportsList?.delayed && reportsList?.paused) && <ReportsList />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 6, colEnd: 9 }} pos={{ colStart: 8, colEnd: -1 }} md={{ colStart: 1, colEnd: 2 }}>
                {homeFeatured?.people?.list && <People />}
                {homeFeatured?.peopleMore?.list && <PeopleMore />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 9, colEnd: -1 }} pos={{ colStart: 1, colEnd: 5 }} md={{ colStart: 2, colEnd: -1 }}>
                {homeFeatured?.calendar && <Events />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 1, colEnd: 9 }} pos={{ colStart: 5, colEnd: -1 }} md={{ colStart: 1, colEnd: -1 }}>
                {homeFeatured?.travel && <Travel />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 9, colEnd: -1 }} pos={{ colStart: 1, colEnd: 5 }} md={{ colStart: 1, colEnd: 2 }}>
                {homeFeatured?.alerts && <Alerts />}
                {homeFeatured?.foods && <Foods />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 1, colEnd: 9 }} pos={{ colStart: 5, colEnd: -1 }} md={{ colStart: 2, colEnd: -1 }}>
                {homeFeatured?.salesProfits && <SalesProfits />}
            </Grid.Item>
            <Grid.Item lg={{ colStart: 9, colEnd: -1 }} pos={{ colStart: 1, colEnd: 5 }} md={{ colStart: 1, colEnd: 2 }}>
                {homeFeatured?.race && <Race />}
            </Grid.Item>
        </Grid.Template>
    )
}