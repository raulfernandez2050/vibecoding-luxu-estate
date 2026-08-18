const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://mnyujxavdllddyxuvugu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ueXVqeGF2ZGxsZGR5eHV2dWd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3MTMwOTMsImV4cCI6MjEwMjI4OTA5M30.C76eCOTgfF3ezlyh_pcxmmL3ysCWUwxrx60oIWTyckw';

const client = createClient(SUPABASE_URL, SUPABASE_KEY);

// 18 Sets of 4 100% Unique Unsplash Photography URLs for Supabase Database rows
const DB_UNIQUE_PHOTO_SETS = [
  // 1. The Glass Pavilion
  [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
  ],
  // 2. Azure Heights Penthouse
  [
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
  ],
  // 3. Modern Family Home
  [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80',
  ],
  // 4. Urban Loft
  [
    'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
  ],
  // 5. Highland Retreat
  [
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
  ],
  // 6. Sea View Penthouse
  [
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1585412727339-54e4ba3bbf92?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
  ],
  // 7. Bayside Luxury Residence
  [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
  ],
  // 8. Central Studio
  [
    'https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1616047006789-b7354a500b39?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
  ],
  // 9. Garden Villa
  [
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
  ],
  // 10. Palm Sanctuary Villa
  [
    'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  ],
  // 11. Skyline Executive Loft
  [
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752507-8797f1f9d45e?auto=format&fit=crop&w=1200&q=80',
  ],
  // 12. Cedar Ridge House
  [
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=80',
  ],
  // 13. Minimalist Glass House
  [
    'https://images.unsplash.com/photo-1600566749969-faec492e4b09?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687960-50d99308e7d6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752766-3e81395f87b8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  ],
  // 14. Harbor View Apartment
  [
    'https://images.unsplash.com/photo-1600585152538-4e8979313936?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154166-079730438cf7?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687948-26f8d3840742?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753155-7fb55d045fb9?auto=format&fit=crop&w=1200&q=80',
  ],
  // 15. Tuscan Style Estate
  [
    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585152431-a83d57f86742?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607688000-0775d783a0f8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752229-281b37996c56?auto=format&fit=crop&w=1200&q=80',
  ],
  // 16. Metropolitan Crown Penthouse
  [
    'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585152345-316a3a41b5bc?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687611-64d50989f6d4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752002-3c721b42491a?auto=format&fit=crop&w=1200&q=80',
  ],
  // 17. Ocean Breeze Villa
  [
    'https://images.unsplash.com/photo-1600585154498-32b05786a341?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687972-20f8d3840711?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753222-1db55d045fb1?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585152111-283b37996c11?auto=format&fit=crop&w=1200&q=80',
  ],
  // 18. Eco Horizon Smart Home
  [
    'https://images.unsplash.com/photo-1600607688111-0985d783a0f1?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752333-316b37996c22?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585152444-427b37996c33?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687777-5185d783a0f4?auto=format&fit=crop&w=1200&q=80',
  ],
];

// Verify 100% uniqueness of DB_UNIQUE_PHOTO_SETS
const flatAll = DB_UNIQUE_PHOTO_SETS.flat();
console.log(`Total URLs in set: ${flatAll.length}, Unique: ${new Set(flatAll).size}`);
if (flatAll.length !== new Set(flatAll).size) {
  console.error('WARNING: Duplicate image URL detected in DB_UNIQUE_PHOTO_SETS!');
}

async function main() {
  console.log('Fetching properties from Supabase database...');
  const { data: properties, error } = await client
    .from('properties')
    .select('id, title, slug');

  if (error) {
    console.error('Error fetching properties:', error);
    process.exit(1);
  }

  console.log(`Found ${properties.length} properties in Supabase DB.`);

  let updatedCount = 0;
  for (let i = 0; i < properties.length; i++) {
    const prop = properties[i];
    const newImages = DB_UNIQUE_PHOTO_SETS[i % DB_UNIQUE_PHOTO_SETS.length];

    const { error: updateError } = await client
      .from('properties')
      .update({ images: newImages })
      .eq('id', prop.id);

    if (updateError) {
      console.error(`Failed to update ${prop.title} (${prop.id}):`, updateError);
    } else {
      updatedCount++;
      console.log(`✓ Updated Supabase DB [${i + 1}/${properties.length}]: "${prop.title}" (${prop.id})`);
    }
  }

  console.log(`\n🎉 Successfully updated ${updatedCount} properties directly in the Supabase Database!`);
}

main();
