import Button from '@ui/Button';
import Box from '@ui/Box';
import Carousel from '@ui/Carousel';
import Grid from '@ui/Grid';
import Heading from '@ui/Heading';
import Image from '@ui/Image';
import Item from '@ui/Item';
import Spacer from '@ui/Spacer';
import SvgIcon from '@ui/SvgIcon';

// misc
import { useStoreContext } from '@stores/StoreContext';
import { headings } from '@helpers/Lab';
import Description from '@components/common/Description';
import Preview from '@components/common/Preview';
import BreadcrumbsWrapper from '@components/lab/BreadcrumbsWrapper';
import ShowCode from '@components/lab/ShowCode';
import CodePanel from '@components/common/CodePanel';

// assets
import { IconAngleLeft } from '@icon/general/angle-left';
import { IconAngleRight } from '@icon/general/angle-right';

export default function () {
    const { api } = useStoreContext();
    const title = headings('carousel');

    const carousel = api?.lab?.carousel;
    const desc = carousel?.desc;
    const text = carousel?.text;
    const img = carousel?.img;

    if (carousel) return (
        <>
        <BreadcrumbsWrapper>{title?.h1}</BreadcrumbsWrapper>
        <Heading as='h1'>{title?.h1}</Heading>

        <Box>
            <Heading as='h3' id={title?.hash[0]}>
                {title?.h3[0]}
            </Heading>
            <ShowCode id='html' />
        </Box>

        <Description>{desc?.html}</Description>
        <Preview>
            <Carousel col={1}>
                <Carousel.Slider className='ui-ease-slow'>

                    <Carousel.Content>
                        <Grid.Template leftSide={500} fluid='lg' className='ui-p-10'>
                            <Grid.Template size={{ cols: 6 }} gap='xs'>
                                <Grid.Item pos={{ xStart: 1, xEnd: 4 }}>
                                    <Image lazy fluid='all' src={img[14]} aspect='landscape' className='ui-round-l ui-no-round-bl' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 4, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={img[10]} aspect='landscape' className='ui-round-r ui-no-round-br' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 1, xEnd: 3 }}>
                                    <Image lazy fluid='all' src={img[7]} aspect='landscape' className='ui-round-l ui-no-round-tl' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 3, xEnd: 5 }}>
                                    <Image lazy fluid='all' src={img[8]} aspect='landscape' className='ui-no-round' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 5, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={img[6]} aspect='landscape' className='ui-round-r ui-no-round-tr' />
                                </Grid.Item>
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-items-l'>
                                <Heading as='h3'>{text?.travelTitle}</Heading>
                                <Item as='p' className='ui-color-black-50 ui-font-relax ui-m-25-b'>
                                    {text?.travelText1}
                                    <Spacer size={10} />
                                    {text?.travelText1}
                                </Item>
                                <Button fluid='xs' className='ui-circle'>{text?.more}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                    <Carousel.Content>
                        <Grid.Template leftSide={470} fluid='lg' className='ui-p-10'>
                            <Grid.Template size={{ cols: 3 }} gap='xs'>
                                <Image lazy fluid='all' src={img[0]} aspect='square' className='ui-round-l ui-no-round-bl' />
                                <Image lazy fluid='all' src={img[1]} aspect='square' className='ui-no-round' />
                                <Image lazy fluid='all' src={img[2]} aspect='square' className='ui-round-r ui-no-round-br' />
                                <Image lazy fluid='all' src={img[3]} aspect='square' className='ui-round-l ui-no-round-tl' />
                                <Image lazy fluid='all' src={img[4]} aspect='square' className='ui-no-round' />
                                <Image lazy fluid='all' src={img[5]} aspect='square' className='ui-round-r ui-no-round-tr' />
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-items-l'>
                                <Heading as='h3'>{text?.friendsTitle}</Heading>
                                <Item as='p' className='ui-color-black-50 ui-font-relax ui-m-25-b'>
                                    {text?.friendsText1}
                                    <Spacer size={10} />
                                    {text?.friendsText2}
                                </Item>
                                <Button fluid='xs' className='ui-circle'>{text?.more}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                </Carousel.Slider>
                <Carousel.Nav>
                    <Carousel.Prev ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleLeft} />
                    </Carousel.Prev>
                    <Carousel.Dots />
                    <Carousel.Next ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleRight} />
                    </Carousel.Next>
                </Carousel.Nav>
            </Carousel>
        </Preview>

        <Description>{desc?.htmlAnimate}</Description>
        <Preview>
            <Carousel col={1} slide={5000}>
                <Carousel.Slider className='ui-ease-slow'>

                    <Carousel.Content animate={200}>
                        <Grid.Template leftSide={500} fluid='lg' className='ui-p-10'>
                            <Grid.Template size={{ cols: 6 }} gap='xs' className='ui-ease-2nd-layout ui-ease-2nd-slow ui-ease-2nd-in-out'>
                                <Grid.Item pos={{ xStart: 1, xEnd: 4 }}>
                                    <Image lazy fluid='all' src={img[14]} aspect='landscape' className='ui-round-l ui-no-round-bl ui-bring-back' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 4, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={img[10]} aspect='landscape' className='ui-round-r ui-no-round-br ui-bring-front' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 1, xEnd: 3 }}>
                                    <Image lazy fluid='all' src={img[7]} aspect='landscape' className='ui-round-l ui-no-round-tl ui-bring-l' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 3, xEnd: 5 }}>
                                    <Image lazy fluid='all' src={img[8]} aspect='landscape' className='ui-no-round ui-bring-b' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 5, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={img[6]} aspect='landscape' className='ui-round-r ui-no-round-tr ui-bring-r' />
                                </Grid.Item>
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-items-l ui-ease-slow ui-bring-r'>
                                <Heading as='h3'>{text?.travelTitle}</Heading>
                                <Item as='p' className='ui-color-black-50 ui-font-relax ui-m-25-b'>
                                    {text?.travelText1}
                                    <Spacer size={10} />
                                    {text?.travelText1}
                                </Item>
                                <Button fluid='xs' className='ui-circle'>{text?.more}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                    <Carousel.Content animate={200}>
                        <Grid.Template leftSide={470} fluid='lg' className='ui-p-10'>
                            <Grid.Template size={{ cols: 3 }} gap='xs' className='ui-ease-1st-layout ui-ease-1st-slow ui-ease-1st-in-out'>
                                <Image lazy fluid='all' src={img[0]} aspect='square' className='ui-round-l ui-no-round-bl ui-bring-back' />
                                <Image lazy fluid='all' src={img[1]} aspect='square' className='ui-no-round ui-bring-front' />
                                <Image lazy fluid='all' src={img[2]} aspect='square' className='ui-round-r ui-no-round-br ui-bring-back' />
                                <Image lazy fluid='all' src={img[3]} aspect='square' className='ui-round-l ui-no-round-tl ui-bring-front' />
                                <Image lazy fluid='all' src={img[4]} aspect='square' className='ui-no-round ui-bring-back' />
                                <Image lazy fluid='all' src={img[5]} aspect='square' className='ui-round-r ui-no-round-tr ui-bring-front' />
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-items-l ui-ease-slow ui-bring-r'>
                                <Heading as='h3'>{text?.friendsTitle}</Heading>
                                <Item as='div' className='ui-color-black-50 ui-font-relax ui-m-25-b'>
                                    {text?.friendsText1}
                                    <Spacer size={10} />
                                    {text?.friendsText2}
                                </Item>
                                <Button fluid='xs' className='ui-circle'>{text?.more}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                </Carousel.Slider>
                <Carousel.Nav>
                    <Carousel.Prev ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleLeft} />
                    </Carousel.Prev>
                    <Carousel.Dots />
                    <Carousel.Next ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleRight} />
                    </Carousel.Next>
                </Carousel.Nav>
            </Carousel>
        </Preview>

        <CodePanel type='react' id='html'>
{`<Carousel xl={2} lg={2} col={1} md={3} sm={2} xs={1} slide={5000} start={2}>
    <Carousel.Slider>

        <Carousel.Content animate={200}>
            <Image src='1.jpg' className='ui-bring-back' />
            <Image src='2.jpg' className='ui-bring-front' />
            <Item as='span' className='ui-bring-r'>
                Content
            </Item>
        </Carousel.Content>

    </Carousel.Slider>
    <Carousel.Nav>
        <Carousel.Prev square>
            <SvgIcon type='js' src={IconAngleLeft} />
        </Carousel.Prev>
        <Carousel.Dots />
        <Carousel.Next square>
            <SvgIcon type='js' src={IconAngleRight} />
        </Carousel.Next>
    </Carousel.Nav>
</Carousel>

// col                  : 1 - 12 default column size
// xl, lg, md, sm, xs   : responsive colum sizes
// slide                : starts the slide animation in milliseconds
// start                : shows the slide at the specified
// animate              : sets the animation duration for the contents
// ui-bring-*           : front | back | t | r | b | l animates the contents`}
        </CodePanel>

        <Spacer size={30} className='ui-m-30-v' />

        <Box>
            <Heading as='h3' id={title?.hash[1]}>
                {title?.h3[1]}
            </Heading>
            <ShowCode id='image' />
        </Box>

        <Description>{desc?.img}</Description>
        <Preview>
            <Carousel col={8} md={4} sm={3} xs={1} slide={2000}>
                <Carousel.Slider className='ui-ease-slow'>

                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[6]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[7]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[8]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[9]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[10]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[11]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[12]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[13]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[14]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[15]} aspect='landscape' />
                    </Carousel.Content>
                     <Carousel.Content>
                        <Image lazy fluid='all' src={img[6]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[7]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[8]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[9]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[10]} aspect='landscape' />
                    </Carousel.Content>

                </Carousel.Slider>
                <Carousel.Nav>
                    <Carousel.Prev ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleLeft} />
                    </Carousel.Prev>
                    <Carousel.Dots />
                    <Carousel.Next ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleRight} />
                    </Carousel.Next>
                </Carousel.Nav>
            </Carousel>
        </Preview>

        <Description>{desc?.imgHalf}</Description>
        <Preview>
            <Carousel half col={4} md={3} sm={2} xs={2}>
                <Carousel.Slider>

                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[14]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[7]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[8]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[7]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[9]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[10]} aspect='landscape' />
                    </Carousel.Content>
                    <Carousel.Content>
                        <Image lazy fluid='all' src={img[11]} aspect='landscape' />
                    </Carousel.Content>

                </Carousel.Slider>
                <Carousel.Nav>
                    <Carousel.Prev ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleLeft} />
                    </Carousel.Prev>
                    <Carousel.Dots />
                    <Carousel.Next ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleRight} />
                    </Carousel.Next>
                </Carousel.Nav>
            </Carousel>
        </Preview>

        <CodePanel type='react' id='image'>
{`<Carousel half col={8} md={4} sm={3} xs={1} slide={2000}>
    <Carousel.Slider>

        <Carousel.Content>
            <Image src='1.jpg' />
        </Carousel.Content>
        <Carousel.Content>
            <Image src='2.jpg' />
        </Carousel.Content>
        <Carousel.Content>
            <Image src='3.jpg' />
        </Carousel.Content>

    </Carousel.Slider>
    <Carousel.Nav>
        <Carousel.Prev square>
            <SvgIcon type='js' src={IconAngleLeft} />
        </Carousel.Prev>
        <Carousel.Dots />
        <Carousel.Next square>
            <SvgIcon type='js' src={IconAngleRight} />
        </Carousel.Next>
    </Carousel.Nav>
</Carousel>

// half                 : shows half of the last content`}
        </CodePanel>
        </>
    )
}
