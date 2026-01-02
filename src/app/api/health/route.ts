import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: {
      mongodb: {
        status: 'unknown',
        connected: false,
        error: null as string | null,
      }
    }
  };

  // Test MongoDB
  try {
    const db = await getDatabase();
    await db.admin().ping();
    health.database.mongodb.status = 'healthy';
    health.database.mongodb.connected = true;
  } catch (error) {
    health.database.mongodb.status = 'error';
    health.database.mongodb.error = error instanceof Error ? error.message : 'Unknown error';
    health.status = 'degraded';
  }

  const statusCode = health.status === 'healthy' ? 200 : 
                    health.status === 'degraded' ? 200 : 500;

  return NextResponse.json(health, { status: statusCode });
}
