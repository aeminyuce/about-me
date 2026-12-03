import { memo, useState } from 'react';
import Button from '@ui/Button';
import Box from '@ui/Box';
import Card from '@ui/Card';
import DonutChart from '@ui/DonutChart';
import Grid from '@ui/Grid';
import Item from '@ui/Item';
import ListGroup from '@ui/ListGroup';
import ProgressBar from '@ui/ProgressBar';
import Tab from '@ui/Tab';

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { ReportsListProps, ReportsListGroupProps } from '@models/Home_Featured';

const Report = (props: any) => {
    const { themeA, themeB, api } = useStoreContext();

    const { type } = props;
    const theme = type === 'l' ? themeA: themeB;

    const reportsData = api?.home_featured?.reports;
    const getData = reportsData[type];

    return (
        <Card className={`ui-p-15 ui-shadow ui-round-${type}`}>
            <Box className='ui-font-tight ui-m-10-v'>
                <Item as='span' className='ui-font-multi'>
                    {getData?.name}
                </Item>
                <Item as='span' alignSelf='r' className='ui-font-3xl ui-m-10-l'>
                    {getData?.reports}
                </Item>
            </Box>

            <Item as='div' className='ui-color-black-25 ui-font-ellipsis ui-m-10-b'>
                {getData?.percent}
            </Item>

            <ProgressBar className={`ui-round ${theme}`}>
                <ProgressBar.Item percent={getData?.progressPercent / 3} className='ui-fill-dark-300'/>
                <ProgressBar.Item percent={getData?.progressPercent / 3} className='ui-fill-dark-200'/>
                <ProgressBar.Item percent={getData?.progressPercent / 3} className='ui-fill-dark-100'/>
            </ProgressBar>
        </Card>
    )
}

export const Reports = () => {
    return (
        <Grid.Row hGap='xxs' vGap='no' fluid='no' className='ui-highlight'>
            <Grid.Col size={6}>
                <Report type='l' />
            </Grid.Col>
            <Grid.Col size={6}>
                <Report type='r' />
            </Grid.Col>
        </Grid.Row>
    )
}

const ReportsListGroup = memo((props: ReportsListGroupProps) => {
    // when parent tabs toggled, prevent re-rendering of the donut charts
    const { themeA, themeB, list } = props;

    return (
        <ListGroup noScrollBg className='ui-round-t'>
            <ListGroup.List>

                {list?.map((item: ReportsListProps, index: number) => {
                    const isEven = index % 2 === 0;
                    const theme = isEven ? themeA : themeB;

                    return (
                        <ListGroup.Item key={item.name}>
                            <Box vertical as='span' gap={5} alignItems='l' className='ui-p-5-t ui-m-2-t'>
                                {item.name}
                                <Item as='span' className='ui-color-black-50 ui-font-sm'>{item.reports}</Item>
                            </Box>

                            <DonutChart.Holder as='span' msg={item.percent} className='ui-item-r'>
                                <DonutChart.Item percent={item.chartPercent} className={`ui-stroke ${theme}`} />
                            </DonutChart.Holder>
                        </ListGroup.Item>
                    )
                })}

            </ListGroup.List>
        </ListGroup>
    )
});

export const ReportsList = () => {
    const { themeA, themeB, api } = useStoreContext();
    const [tabs, setTabs] = useState<number[]>([]);

    const reportsList = api?.home_featured?.reportsList;

    return (
        <Card className='home-reports-list ui-p-15-t ui-p-15-h ui-shadow ui-round'>
            <Tab.Holder className={themeB} dataClasses='ui-fill-dark-100'>
                <Button.Wrapper type='holder' gap={2} ease='1st' className='ui-m-15-b ui-round-1st'>

                    {reportsList && Object.keys(reportsList).map((name: string, index: number) => {
                        const isActive = index === 0;
                        const classes = isActive ? 'ui-tab ui-fill-dark-100 ui-active' : 'ui-tab';
                        const text = name.charAt(0).toUpperCase() + name.slice(1);

                        return (
                            <Button key={name} noease square active={isActive} className={classes} onClick={() => setTabs(values => [...values, index])}>
                                {text}
                            </Button>
                        )
                    })}

                </Button.Wrapper>

                <Tab.Content open>
                    <ReportsListGroup themeA={themeA} themeB={themeB} list={reportsList?.delayed} />
                </Tab.Content>
                <Tab.Content>
                    {/* use lazy when use different component */}
                    {tabs.includes(1) && <ReportsListGroup themeA={themeA} themeB={themeB} list={reportsList?.paused} />}
                </Tab.Content>
            </Tab.Holder>
        </Card>
    )
}