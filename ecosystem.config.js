module.exports = {
	apps: [
		{
			name: 'neuroflow',
			script: 'node_modules/.bin/next',
			args: 'start -p 9002 -H 0.0.0.0',
			cwd: '/home/yamz/sites/NeuroFlow',
			exec_mode: 'fork',
			instances: 1,
			autorestart: true,
			watch: false,
			max_memory_restart: '1500M',
			node_args: '--max-old-space-size=1200',
			min_uptime: '10s',
			max_restarts: 10,
			restart_delay: 4000,
			kill_timeout: 30000,
			listen_timeout: 10000,
			env: {
				NODE_ENV: 'production',
				PORT: 9002,
				HOSTNAME: '0.0.0.0',
				NODE_OPTIONS: '--max-old-space-size=1200',
				NEXT_TELEMETRY_DISABLED: '1'
			},
			error_file: '/home/yamz/sites/NeuroFlow/logs/pm2-error.log',
			out_file: '/home/yamz/sites/NeuroFlow/logs/pm2-out.log',
			log_file: '/home/yamz/sites/NeuroFlow/logs/pm2-combined.log',
			time: true,
			merge_logs: true,
			log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
			shutdown_with_message: true
		}
	]
}
