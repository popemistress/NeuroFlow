import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();
    
    // Test the connection by getting server info
    const admin = db.admin();
    const serverInfo = await admin.serverInfo();
    
    return NextResponse.json({
      success: true,
      message: 'MongoDB connection successful',
      version: serverInfo.version,
      database: db.databaseName,
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'MongoDB connection failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
