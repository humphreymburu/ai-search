import type {FC} from "react";
import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import Filter from "@unep/components/Search/Filters/Filter";
import Link from 'next/link'
import PaginationNumber from '@unep/components/Pagination/PaginationNumber';
import {useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';


const filters: QueryFilter[] = [
    {
        name: 'All',
        field_name: ''
    },
    {
        name: 'Publications',
        field_name: 'type',
        value: '',
        multi_value: ['resource', 'report_flagship', 'technical_highlight']
    },
    {
        name: 'Speeches',
        field_name: 'story_type',
        value: 'Speech'
    },
    {
        name: 'Press Releases',
        field_name: 'category_type',
        value: 'press_release',
        multi_value: ['']
    },
    {
        name: 'Stories',
        field_name: 'story_type',
        value: 'Story'
    },
    {
        name: 'Statements',
        field_name: 'story_type',
        value: 'Statements'
    },
    {
        name: 'Events',
        field_name: 'category_type',
        value: 'event_item',
        multi_value: ['']
    },
    {
        name: 'Videos',
        field_name: 'story_type',
        value: 'Video'
    },
    {
        name: 'Technical Highlights',
        field_name: 'category_type',
        value: 'technical_highlight',
        multi_value: ['']
    },
]

const FiltersWrapper: FC = () => {

    const { t } = useTranslation();
    const router = useRouter();
    const { locale } = router;

    const {search} = useSelector((state: RootState) => state);

    const {filter: currentFilter} = search;

    return (
        <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <div className="w-full block pt-4 pb-6">
                <PaginationNumber/>
            </div>

            <div className={'font-semibold uppercase text-sm mb-4'}>
                Filter by Type
            </div>
            {
                filters.map((singleFilter, key) => (
                    <Filter
                        singleFilter={singleFilter}
                        key={key}
                        active={singleFilter.name === currentFilter?.name}
                    />
                ))
            }

            <div className={'font-semibold uppercase text-sm my-4'}>
                <Link href="https://www.unep.org/data-resources">
                    <a className="hover:text-unep-blue">{t("VIEW DATA RESOURCES")}</a>
                </Link>
            </div>
        </div>
    )
}

export default FiltersWrapper;
