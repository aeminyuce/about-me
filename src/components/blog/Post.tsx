import { useSearchParams } from 'react-router';
import Heading from '@ui/Heading';
import Grid from '@ui/Grid';
import Image from '@ui/Image';
import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';
import PageTitle from '@components/common/PageTitle';

export default function () {
    const { api } = useStoreContext();
    const blog = api?.blog;

    const [ searchParams ] = useSearchParams();
    const post = searchParams.get('post');

    // page title
    let pageTitle = 'Blog';

    if (post) {
        const titleItem = blog[post]?.find((item: Record<string, any>) => item?.type === 'postTitle');

        if (titleItem?.data?.text) {
            pageTitle = titleItem.data.text;
        }
    }

    return (
        <PageTitle title={`${pageTitle} | Blog`}>
            <Grid.Template lg={{ cols: 6 }}>
                <Grid.Item lg={{ xStart: 2, xEnd: 6 }} className='blog-post ui-p-30-v'>

                    <Item as='article'>
                        {post && blog[post]?.map((item: Record<string, any>) => {
                            const name = item?.type;
                            switch (name) {
                                case 'postTitle':
                                    return (
                                        <Item key={name} as='header' className='ui-m-15-b'>
                                            <Heading as='h1'>{item?.data?.text}</Heading>
                                        </Item>
                                    );

                                case 'postDate':
                                    return <Item key={name} as='time'>{item?.data?.text}</Item>;

                                case 'postImage':
                                    return (
                                        <Image.Group key={name} className='blog-post-image'>
                                            <Image lazy fluid='all' src={item?.data?.url} alt={item?.data?.alt} aspect='photo' className='ui-round ui-shadow-lg' />
                                            <Image.Caption className='ui-color-black-50 ui-font-italic'>
                                                {pageTitle}
                                            </Image.Caption>
                                        </Image.Group>
                                    );

                                case 'text':
                                    return <Item as='p' key={name} className='ui-font-relax'>{item?.data?.text}</Item>;

                                default:
                                    break;
                            }
                        })}
                    </Item>

                </Grid.Item>
            </Grid.Template>
        </PageTitle>
    )
}
