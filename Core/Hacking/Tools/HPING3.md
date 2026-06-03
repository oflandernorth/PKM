---
tags:
  - Hacking
---
An advanced form of ping that has different parameters that can be set to make it useful for [[Systematic_Network_Scanning]]
It can be used to send custom TCP/IP packets and to display them like normal ping replies,
it can handle fragmentation, arbitrary packets body and size and can be used in order to transfer files encapsulated under supported protocols.

The different parameters:
	
	Host options:
		-h (--help) shows the help
		-v (--version) shows version
		-c (--count) stops after sending and receiving count reesponse packets
		-i (--interval) wait uX for X microseconds, for example -i u1000
			--fast alias for -i u10000 which is 10 packets for a second
			--faster alias for -i u1000 which is 100 packets for a second
			--flood sent packets as fast as possible does not show replies
		-n (--numeric) numeric output only, does not attempt to lookup symbolic
		names for host addresses
		-q (--quiet) nothing is displayed except the summary lines at startup time 
		and when finished
		-I (--interface) interface name otherwise default routing interface
		-V (--verbose) verbose mode
		-D (--debug) debugging info
		-z (--bind) bind ctrl+z to ttl default to dst port
		-Z (--unbind) unbind ctrl+z
		--beep beep for every matching packet received
	Modes: 
		Default mode is TCP
		-0 (--rawip) is RAW IP mode in this mode hping3 will send IP header with
		data appended with --signature and/or --file
		-1 (--icmp) ICMP mode (default ping)
		-2 (--udp) UDP mode
		-8 (--scan) SCAN mode it expects a group of ports special keyword all will
		check all ports
		EX: hping --scan 1-30,70-90 -S www.target.host
		-9 (--listen) listen mode waits for packet that contain signature and 
		dump from signature end to packet's end for example if hping3 --listen 
		TEST reads a packet that contain 234-09sdwjdawadadk-TESThello_world and 
		it will display hello_world
	IP:
		-a (--spoof) spoof source address which will set a fake IP source address 
		this option ensures that the target will not gain your real address, 
		however replies will be sent to spoofed address, so you cant see them, to 
		find out how to perform spoofed/idle scanning i should see HPING3-HOWTO
			--rand-dest random destination address mode have to specify
			a numerical IP address as target host like 10.0.0.x, all the occurances
			of x will be replaced with a random number in the range 0-255, so to
			obtain internet IP addresses in the whole IPv4 space use something
			like hping x.x.x.x --rand-dest, use --debug to see everytime a new
			IP address is generated
			--rand-source random source address mode which is interesting to 
			use to stress firewall state tables
		-t (--ttl) time to live default is 64
		-N (--id) id default is random
		-W (--winid) use win* id byte ordering
		-r (--rel) relative id field to estimate host traffic
		-f (--frag) split packets in more fragments may pass weak acl
		-x (--morefrag) set more fragments flag
		-y (--dontfrag) set don't fragment flag
		-g (--fragoff) set the fragment offset
		-m (--mtu) set virutal mtu, implies --frag if packet size > mtu
		-o (--tos) type of service default is 0x00
		-G (--rroute) includes RECORD_ROUTE option and display the route buffer
			-lsrr loose source routing and record route
			-ssrr strict source routing and record route
		-H (--ipproto) set the IP protocol field, only in RAW IP mode
	ICMP:
		-C (--icmptype) icmp type default is echo request
		-K (-icmpcode) icmp code default is 0
			--force-icmp send all icmp types default send only supported types
			--icmp-gw set gateway address for the ICMP redirect default is 0.0.0.0
			--icmp-ts alias for --icmp -icmptype 13 ICMP timestamp
			--icmp-addr alias for --icmp --icmptype 17 ICMP address subnet mask
			--icmp-help display help for others icmp options
	UDP/TCP:
		-s (--baseport) base source port default is random
		-p (--destport) ++<port> destination port default is 0 ctrl+z inc/dec
		-k (--keep) keep still source port
		-w (--win) winside default is 64
		-O (--tcpoff) set fale tcp data offset instead of tcphdrlen / 4
		-Q (--seqnum) shows only tcp sequence number
		-b (--badcksum) will try to send packets with a bad IP checksum many
		systems will fix the IP checksum sending the packet so you'll get
		bad UDP/TCP checksum instead
		-M (--setseq) set TCP sequence number
		-L (--setack) set TCP ack 
		-F (--fin) set FIN flag
		-S (--syn) set SYN flag
		-R (--rst) set RST flag
		-P (--push) set PSH flag
		-A (--ack) set ACK flag
		-U (--urg) set URG flag
		-X (--xmas) set X unused flag (0x40)
		-Y (--ymas) set Y unused flag (0x80)
		--tcpexitcode use last tcp->th_flags as exit code
		--tcp-mss enable the TCP MSS option with the given value
		--tcp-timestamp enable the TCP timestamp option to guess the HZ/uptime
	Common:
		-d (--data) data size default is 0
		-E (--file) data from file
		-e (--sign) add 'signature'
		-j (--dump) dump packets in hex
		-J (--print) dump printable characters
		-B (--safe) enable 'safe' protocol
		-u (--end) tell you when --file reached EOF and prevent rewind
		-T (--traceroute) traceroute mode implies --bind and --ttl 1
			-tr-stop exit when receive the first not ICMP in traceroute mode
			--tr-keep-ttl keep the source TTL fixed, useful to monitor just one hop
			--tr-no-rtt dont calculate/show RTT information in traceroute mode