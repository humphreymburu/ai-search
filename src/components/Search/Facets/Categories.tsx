import CheckBox from "@unep/components/Form/Checkbox";

const availableOptions = [
  {
    name: 'News and stories',
    types: ['press_releases', 'article'],
    subtypes: []
  },
  {
    name: 'Reports and publications',
    types: ['resource'],
    subtypes: []
  },
  {
    name: 'Event Resources',
    types: ['event'],
    subtypes: []
  },
  {
    name: 'Multimedia',
    types: ['article'],
    subtypes: ['video']
  },
  {
    name: 'Technical Highlights',
    types: ['resource'],
    subtypes: []
  },
  {
    name: 'Evaluations',
    types: ['resource'],
    subtypes: []
  }
];

function Categories() {
  return (
      <div className={'mb-4'}>
        <div className={'font-semibold'}>
          Categories
        </div>
        {
          availableOptions.map((option, key) => {
            return (
                <CheckBox
                    key={key}
                    label={option.name}
                    onChange={() => {}}
                    dark={false}
                />
            )
          })
        }
      </div>
  )
}

export default Categories;
