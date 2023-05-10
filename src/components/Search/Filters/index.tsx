import type { FC } from "react";
import { QueryFilter } from "@unep/utils/types/query-parameter.type";
import Filter from "@unep/components/Search/Filters/Filter";
import Link from 'next/link'
import PaginationNumber from '@unep/components/Pagination/PaginationNumber';
import { useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';


export const filters: QueryFilter[] = [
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
        value: 'Speech',
        id: 408
    },
    {
        name: 'Press Releases',
        field_name: 'category_type',
        value: 'press_release',
        multi_value: [''],
        id: 52
    },
    {
        name: 'Stories',
        field_name: 'story_type',
        value: 'Story',
        id: 55
    },
    {
        name: 'Statements',
        field_name: 'story_type',
        value: 'Statements',
        id: 429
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
        value: 'Video',
        id: 59
    },
    {
        name: 'Technical Highlights',
        field_name: 'category_type',
        value: 'technical_highlight',
        multi_value: ['']
    },
    {
        name: 'Other Content',
        field_name: 'other_type',
        value: '',
        multi_value: ['landing_page', 'our_work', 'regional_program_activity_work', 'page']
    },
]

const FiltersWrapper: FC = () => {

    const { t } = useTranslation();
    const router = useRouter();
    const { locale } = router;
    const { search, search_results } = useSelector((state: RootState) => state);
    const { story_type, resource_type, type } = search

    const urlFilter = () => {
        let filterName: string;

        if (Number(story_type) === 55) {
            return filterName = "Stories"
        } else if (Number(story_type) === 429) {
            return filterName = "Statements"
        } else if (Number(story_type) === 408) {
            return filterName = "Speeches"
        } else if (type === 'press_release') {
            return filterName = "Press Releases"
        } else if (Number(story_type) === 59) {
            return filterName = "Speeches"
        }
    }

    const { filter: currentFilter } = search;

    console.log("oool", currentFilter?.name, story_type);

    return (
        <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <div className="w-full block pt-4 pb-6">
                <PaginationNumber />
            </div>

            <div className={'font-semibold uppercase text-sm mb-4'}>
                Filter by Type
            </div>
            {
                filters.map((singleFilter, key) => (
                    <Filter
                        singleFilter={singleFilter}
                        key={key}
                        active={(story_type.length > 0 || type!.length > 0) ?
                            singleFilter.name === urlFilter() : singleFilter.name === currentFilter?.name}
                        routerFilter={urlFilter()}
                    />
                ))
            }

            <div className={'font-semibold uppercase text-sm my-4'}>
                <Link
                    href="https://www.unep.org/data-resources"
                    className="hover:text-unep-blue">
                    {t("VIEW DATA RESOURCES")}
                </Link>
            </div>
        </div>
    );
}

export default FiltersWrapper;
