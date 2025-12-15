export const assets = [
    {
        id: 1,
        name: 'Dell Latitude 5420',
        category: 'Laptop',
        department: 'Computer Engineering',
        status: 'In Use',
        assignee: 'Dr. Abebe'
    },
    {
        id: 2,
        name: 'HP LaserJet Pro',
        category: 'Printer',
        department: 'Electrical Engineering',
        status: 'Available',
        assignee: '-'
    },
    {
        id: 3,
        name: 'Projector Sony VPL',
        category: 'Electronics',
        department: 'Computer Engineering',
        status: 'Maintenance',
        assignee: '-'
    },
    {
        id: 4,
        name: 'Office Chair',
        category: 'Furniture',
        department: 'Faculty Office',
        status: 'In Use',
        assignee: 'Secretary'
    },
    {
        id: 5,
        name: 'Desktop PC',
        category: 'Computer',
        department: 'Computer Engineering',
        status: 'Broken',
        assignee: '-'
    },
];

export const departments = [
    {
        id: 1, name:
            'Computer Engineering',
        head: 'Mr. Kebede',
        assetCount: 150
    },
    {
        id: 2, name:
            'Electrical Engineering',
        head: 'Ms. Almaz',
        assetCount: 120
    },
    {
        id: 3,
        name: 'Software Engineering',
        head: 'Mr. John',
        assetCount: 110
    },
    {
        id: 4,
        name: 'Mechanical Engineering',
        head: 'Dr. Belay',
        assetCount: 95
    },
    {
        id: 5,
        name: 'Information Systems',
        head: 'Dr. Dawit',
        assetCount: 90
    },
];

export const recentActivities = [
    {
        id: 1,

        action: 'Asset Assigned',
        item: 'Dell Latitude 5420',
        user: 'Dr. Abebe',
        time: '2 hours ago'
    },
    {
        id: 2,
        action: 'Asset Returned',
        item: 'Projector Sony VPL',
        user: 'Lab Assistant',
        time: '5 hours ago'
    },
    {
        id: 3,
        action: 'New Asset Added',
        item: 'MacBook Pro M2',
        user: 'Admin',
        time: '1 day ago'
    },
];

export const stats = {
    totalAssets: 470,
    available: 45,
    inUse: 410,
    maintenance: 10,
    broken: 5,
};

export const staff = [
    {
        id: 1,
        name: 'Dr. Abebe Kebede',
        role: 'Head of Department',
        phone: '+251911223344',
        department: 'Computer Engineering',
        status: 'Active'
    },
    {
        id: 2,
        name: 'Mr. Yohannes Tadesse',
        role: 'Lecturer',
        phone: '+251922334455',
        department: 'Computer Engineering',
        status: 'Active'
    },
    {
        id: 3,
        name: 'Ms. Sara Mekonnen',
        role: 'Technical Assistant',
        phone: '+251933445566',
        department: 'Electrical Engineering', status: 'On Leave'
    },
    {
        id: 4,
        name: 'Mr. Dawit Alemu',
        role: 'Lab Assistant',
        phone: '+251944556677',
        department: 'Software Engineering', status: 'Active'
    },
];

