import { createConnection } from 'mysql2/promise';
import config from '../prisma.config';

async function main() {
  console.log('🌱 Seeding database...');
  
  const connection = await createConnection(config.datasource.url);
  
  try {
    await connection.execute('DELETE FROM Course');
    await connection.execute('DELETE FROM TestCenter');

    const courses = [
      {
        slug: 'gentlemen-cadets',
        title: 'Gentlemen Cadets',
        description: 'Join FCNB Military Academy as a commissioned officer. This program is designed to train future leaders of the Frontier Corps North Balochistan.',
        shortDescription: 'Join FCNB Military Academy as a commissioned officer',
        imageUrl: '/gallery/fc1.jpg',
        qualification: 'Intermediate (FA/FSc) or equivalent',
        ageMin: 17,
        ageMax: 23,
        gender: 'MALE',
        lastDate: new Date('2026-12-31'),
        isActive: true,
        heightMin: 165,
        heightMax: 200,
        weightMin: 50,
        weightMax: 90,
        maritalStatus: ['SINGLE'],
        nationality: ['PAKISTANI'],
        physicalStandards: {
          chest: 'Minimum 76 cm (unexpanded)',
          vision: '6/6 in both eyes',
          fitness: 'Physically fit as per medical standards',
        },
        requiredDocuments: [
          'CNIC or B-Form',
          'Domicile Certificate',
          'Educational Certificates',
          'Passport Size Photos',
        ],
        selectionProcess: [
          'Initial Screening',
          'Physical Fitness Test',
          'Written Test',
          'Medical Examination',
          'Interview',
        ],
        instructions: {
          note: 'Candidates must bring original documents for verification',
          dress: 'Formal dress required for interview',
        },
      },
      {
        slug: 'lady-cadets',
        title: 'Lady Cadets',
        description: 'Join FCNB as a Lady Cadet and serve your nation with pride. This program offers women the opportunity to serve in various capacities within the Frontier Corps.',
        shortDescription: 'Join as a Lady Cadet and serve your nation with pride',
        imageUrl: '/gallery/fc2.jpg',
        qualification: 'Intermediate (FA/FSc) or equivalent',
        ageMin: 18,
        ageMax: 25,
        gender: 'FEMALE',
        lastDate: new Date('2026-12-31'),
        isActive: true,
        heightMin: 155,
        heightMax: 180,
        weightMin: 45,
        weightMax: 75,
        maritalStatus: ['SINGLE'],
        nationality: ['PAKISTANI'],
        physicalStandards: {
          fitness: 'Physically fit as per medical standards',
          vision: '6/6 in both eyes',
        },
        requiredDocuments: [
          'CNIC or B-Form',
          'Domicile Certificate',
          'Educational Certificates',
          'Passport Size Photos',
        ],
        selectionProcess: [
          'Initial Screening',
          'Physical Fitness Test',
          'Written Test',
          'Medical Examination',
          'Interview',
        ],
        instructions: {
          note: 'Female candidates must bring original documents',
          dress: 'Formal dress required',
        },
      },
      {
        slug: 'soldiers-recruitment',
        title: 'Soldiers Recruitment',
        description: 'Join as a soldier and serve the nation with honor and courage. This is an opportunity for young men to serve in the ranks of FCNB.',
        shortDescription: 'Join as a soldier and serve your nation with pride',
        imageUrl: '/gallery/fc3.jpg',
        qualification: 'Matric or equivalent',
        ageMin: 18,
        ageMax: 25,
        gender: 'MALE',
        lastDate: new Date('2026-12-31'),
        isActive: true,
        heightMin: 165,
        heightMax: 200,
        weightMin: 50,
        weightMax: 85,
        maritalStatus: ['SINGLE', 'MARRIED'],
        nationality: ['PAKISTANI'],
        physicalStandards: {
          chest: 'Minimum 76 cm (unexpanded)',
          vision: '6/9 in both eyes',
          fitness: 'Physically fit',
        },
        requiredDocuments: [
          'CNIC or B-Form',
          'Domicile Certificate',
          'Matric Certificate',
          'Passport Size Photos',
        ],
        selectionProcess: [
          'Initial Screening',
          'Physical Fitness Test',
          'Medical Examination',
        ],
        instructions: {
          note: 'Bring original documents',
          dress: 'Casual dress allowed',
        },
      },
    ];
    
    for (const course of courses) {
      await connection.execute(
        `INSERT INTO Course (id, slug, title, description, shortDescription, imageUrl, qualification, ageMin, ageMax, gender, lastDate, isActive, heightMin, heightMax, weightMin, weightMax, maritalStatus, nationality, physicalStandards, requiredDocuments, selectionProcess, instructions, createdAt, updatedAt)
         VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          course.slug,
          course.title,
          course.description,
          course.shortDescription,
          course.imageUrl,
          course.qualification,
          course.ageMin,
          course.ageMax,
          course.gender,
          course.lastDate,
          course.isActive,
          course.heightMin,
          course.heightMax,
          course.weightMin,
          course.weightMax,
          JSON.stringify(course.maritalStatus),
          JSON.stringify(course.nationality),
          JSON.stringify(course.physicalStandards),
          JSON.stringify(course.requiredDocuments),
          JSON.stringify(course.selectionProcess),
          JSON.stringify(course.instructions)
        ]
      );
    }

    const testCenters = [
      {
        name: 'FCNB Headquarters',
        city: 'Quetta',
        address: 'Cantonment Area, Quetta, Balochistan',
        capacity: 500,
        isActive: true,
      },
      {
        name: 'Loralai Test Center',
        city: 'Loralai',
        address: 'FC Camp, Loralai, Balochistan',
        capacity: 300,
        isActive: true,
      },
      {
        name: 'Zhob Test Center',
        city: 'Zhob',
        address: 'FC Camp, Zhob, Balochistan',
        capacity: 250,
        isActive: true,
      },
      {
        name: 'Sibi Test Center',
        city: 'Sibi',
        address: 'FC Camp, Sibi, Balochistan',
        capacity: 200,
        isActive: true,
      },
    ];
    
    for (const center of testCenters) {
      await connection.execute(
        `INSERT INTO TestCenter (id, name, city, address, capacity, isActive, createdAt, updatedAt)
         VALUES (UUID(), ?, ?, ?, ?, ?, NOW(), NOW())`,
        [center.name, center.city, center.address, center.capacity, center.isActive]
      );
    }

    console.log('✅ Database seeded successfully!');
    console.log(`📚 Created ${courses.length} courses`);
    console.log(`🏢 Created ${testCenters.length} test centers`);
  } finally {
    await connection.end();
  }
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  });
