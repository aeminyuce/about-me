import { type InputEvent, useState } from 'react';
import Box from '@ui/Box';
import Calendar from '@ui/Calendar';
import CalendarPicker from '@ui/CalendarPicker';
import Grid from '@ui/Grid';
import Item from '@ui/Item';
import Heading from '@ui/Heading';
import Spacer from '@ui/Spacer';

// misc
import { useStoreContext } from '@stores/StoreContext';
import { headings } from '@helpers/Lab';
import Description from '@components/common/Description';
import Preview from '@components/common/Preview';
import BreadcrumbsWrapper from '@components/lab/BreadcrumbsWrapper';
import ShowCode from '@components/lab/ShowCode';
import CodePanel from '@components/common/CodePanel';

export default function () {
    const { api } = useStoreContext();
    const title = headings('calendar');

    const calendar = api?.lab?.calendar;
    const desc = calendar?.desc;
    const text = calendar?.text;
    const dates = calendar?.dates;
    const details = calendar?.details;

    if (calendar) return (
        <>
        <BreadcrumbsWrapper>{title?.h1}</BreadcrumbsWrapper>
        <Heading as='h1'>{title?.h1}</Heading>

        <Box>
            <Heading as='h3' id={title?.hash[0]}>
                {title?.h3[0]}
            </Heading>
            <ShowCode id='styles' />
        </Box>

        <Description>{desc?.styles}</Description>
        <Preview>
            <Grid.Template lg={{ cols: 10 }} className='ui-round-2nd'>
                <Grid.Item lg={{ xStart: 2, xEnd: 6 }}>
                    <Calendar className='ui-shadow' />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 6, xEnd: 10 }}>
                    <Calendar className='ui-shadow ui-theme-blue' />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 2, xEnd: 6 }}>
                    <Calendar className='ui-border ui-theme-redPurple' />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 6, xEnd: 10 }}>
                    <Calendar className='ui-theme-blueGreen ui-fill-light-100' />
                </Grid.Item>
            </Grid.Template>
        </Preview>

        <CodePanel type='react' id='styles'>
{`// show the calendar as today
<Calendar />`}
        </CodePanel>

        <Spacer size={30} className='ui-m-30-v' />

        <Box>
            <Heading as='h3' id={title?.hash[1]}>
                {title?.h3[1]}
            </Heading>
            <ShowCode id='predefined' />
        </Box>

        <Description>{desc?.details}</Description>
        <Preview>
            <Grid.Template lg={{ cols: 10 }} className='ui-round-2nd'>
                <Grid.Item lg={{ xStart: 2, xEnd: 6 }}>
                    <Item as='div' className='ui-color-black-50 ui-m-15-b'>
                        {`${text?.prev}'${dates?.defined1}'`}
                    </Item>
                    <Calendar className='ui-shadow' data={{ date: dates?.defined1 }} />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 6, xEnd: 10 }}>
                    <Item as='div' className='ui-color-black-50 ui-m-15-b'>
                        {`${text?.next}'${dates?.defined2}'`}
                    </Item>
                    <Calendar className='ui-shadow' data={{ date: dates?.defined2 }} />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 2, xEnd: 6 }}>
                    <Item as='div' className='ui-color-black-50 ui-m-15-b'>
                        {`${text?.month}'${dates?.defined3}'`}
                    </Item>
                    <Calendar className='ui-shadow' data={{ date: dates?.defined3 }} />
                </Grid.Item>
                <Grid.Item lg={{ xStart: 6, xEnd: 10 }}>
                    <Item as='div' className='ui-color-black-50 ui-m-15-b'>
                        {`${text?.yearMonth}'${dates?.defined4}'`}
                    </Item>
                    <Calendar className='ui-shadow' data={{ date: dates?.defined4 }} />
                </Grid.Item>
            </Grid.Template>
        </Preview>

        <CodePanel type='react' id='predefined'>
{`// previous month
<Calendar data={{ date: 'prev' }} />

// next month
<Calendar data={{ date: 'next' }} />

// defined month
<Calendar data={{ date: '10' }} />

// defined year and month
<Calendar data={{ date: '2026,1' }} />`}
        </CodePanel>

        <Spacer size={30} className='ui-m-30-v' />

        <Box>
            <Heading as='h3' id={title?.hash[2]}>
                {title?.h3[2]}
            </Heading>
            <ShowCode id='details' />
        </Box>

        <Description>{desc?.details}</Description>
        <Preview>
            <Grid.Template lg={{ cols: 8 }}>
                <Grid.Item lg={{ xStart: 3, xEnd: 7 }}>
                    <Calendar className='ui-round ui-shadow ui-theme-purpleBlue' data={{ date: dates?.details }} json={details} />
                </Grid.Item>
            </Grid.Template>
        </Preview>

        <CodePanel type='react' id='details'>
{`// json for defined year and month
const json = [
    {
        "day": 12,
        "year": 2025,
        "month": 6,
        "dayName": "Wednesday",
        "details": {
            "11:00": "<a href=\"#\" target=\"_blank\">Team Strategy Meeting</a>",
            "14:00": "<a href=\"#\" target=\"_blank\">Product Launch Briefing</a>",
            "15:00": "<a href=\"#\" target=\"_blank\">Client Call: Project X</a>",
        }
    }
]

// calendar with JSON displays the same defined date and month
<Calendar data={{ date: '2025,6' }} json={json} />`}
        </CodePanel>

        <Spacer size={30} className='ui-m-30-v' />

        <Box>
            <Heading as='h3' id={title?.hash[3]}>
                {title?.h3[3]}
            </Heading>
            <ShowCode id='pickers' />
        </Box>

        <Description>{desc?.pickers}</Description>
        <PickersForm />

        <CodePanel type='react' id='pickers'>
{`// picker with an empty input
<CalendarPicker inline='always' />

// picker with a filled input
<CalendarPicker value='02/05/2026' />

// inline               : inline | xs
// value                : show picker with defined date`}
        </CodePanel>
        </>
    )
}

const PickersForm = () => {
    // separated for improve performance: forms re-renders on every keystroke
    const { api } = useStoreContext();

    const calendar = api?.lab?.calendar;
    const dates = calendar?.dates;

    const initialValue = {
        pickerA: '',
        pickerB: dates?.picker ?? '',
        pickerC: '',
        pickerD: dates?.picker ?? '',
    }

    const [forms, setForms] = useState<Record<string, string>>({});
    const pickers = { ...initialValue, ...forms };

    const formHandle = (e: InputEvent<HTMLInputElement>) => {

        const { name, value } = e.currentTarget;
        setForms(values => ({...values, [name]: value}));

    }

    return (
        <Preview>
            <Grid.Template size={{ cols: 8 }} fluid='xs' className='ui-highlight ui-round-2nd'>
                <Grid.Item pos={{ xStart: 2, xEnd: 5 }} className='ui-items-r'>
                    <CalendarPicker inline='xs' name='pickerA' value={pickers.pickerA} onInput={formHandle} />
                </Grid.Item>
                <Grid.Item pos={{ xStart: 5, xEnd: 8 }} className='ui-items-l'>
                    <CalendarPicker inline='xs' name='pickerB' value={pickers.pickerB} onInput={formHandle} />
                </Grid.Item>
            </Grid.Template>

            <Grid.Template size={{ cols: 2 }} fluid='md' className='ui-round-1st'>
                <CalendarPicker name='pickerC' value={pickers.pickerC} onInput={formHandle} />
                <CalendarPicker name='pickerD' value={pickers.pickerD} onInput={formHandle} />
            </Grid.Template>
        </Preview>
    )
}
