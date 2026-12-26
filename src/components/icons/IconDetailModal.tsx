import type { MouseEvent } from 'react';
import Button from '@ui/Button';
import Grid from '@ui/Grid';
import Item from '@ui/Item';
import Heading from '@ui/Heading';
import SvgIcon from '@ui/SvgIcon';

// misc
import type { IconDetailsProps } from '@models/Icons';
import { togglePoints, copyIconPath } from '@helpers/Icons';

export default function (props: IconDetailsProps) {
    const { name, category, list } = props;

    return (
        <Grid.Template leftSide={400} fluid='sm'>
            <SvgIcon type='sprite' fluid src={list as string} symbolId={name} opacity='no' className='icon-detail' />
            <Item as='div' className='ui-p-30-v ui-sm-no-p-v'>

                <Heading as='h2'>SVG Icon Details</Heading>

                <Grid.Template as='dl' size={{ cols: 3 }} sm={{ cols: 2 }} className='ui-m-30-v'>
                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Icon name</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>{name}</Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Category name</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>{category}</Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Points count</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>
                        <Item as='span' className='paths-count'></Item> points
                    </Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>File size</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>
                        <Item as='span' className='icon-size'></Item>kb
                    </Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Canvas size</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>
                        <Item as='span' className='icon-canvas'></Item>px
                    </Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Designed with</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>Figma</Grid.Item>

                    <Grid.Item as='dt' pos={{ xStart: 1, xEnd: 2 }} className='ui-color-black-50'>Optimized wih</Grid.Item>
                    <Grid.Item as='dd' pos={{ xStart: 2, xEnd: -1 }}>SVGO</Grid.Item>
                </Grid.Template>

                <Button.Wrapper type='holder' gap={2} ease='1st' className='ui-round-1st ui-theme-purpleBlue'>
                    <Button noease onClick={(e: MouseEvent<HTMLElement>) => togglePoints(e.currentTarget as HTMLElement)} className='toggle-points ui-fill-dark-100'>
                        Toggle points
                    </Button>
                    <Button noease onClick={() => copyIconPath(name, category)} className='ui-fill-dark-100'>
                        Copy path
                    </Button>
                </Button.Wrapper>

            </Item>
        </Grid.Template>
    )
}