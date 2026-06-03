---
tags:
  - Hacking
---
The step after [[Footprinting_&_Reconnaissance]] Involves the systematic steps below:
	-Find hosts:
		Wardialing (ToneLoc, Phonesweep, THC-SCAN) used back when dial up internets were a thing
		Wardriving is the much newer method involving either walking by or driving or biking down a neighborhood for example and scanning all the wireless networks
		ping / hping3
			concept
			nmap -sP -v {IP/netmask} | this command will look for connected devices to the network range given, returns every IP within the range and shows if a host is up on that IP or not
		ping sweep tools
		nmap -sn (sweep network) returns the connected devices MAC address and if possible IP of connected devices
	-Find ports:
		Banner Grabbing (Identify OS / Service / Version ...)
		By remembering the TCP flow there is a lot you can do, for example some ports are used for services so for them to be accessible the port also has to be open 
		To check for open ports check out [[NMAP]] and [[HPING3]]
	-Vulnerability Scanning
	-Document / Network Diagram / Report 
		during these steps it is advised to Document your progress, findings, and more
		and making the network diagram using the propriate tools
		or even write a report of your progress
	-And... Evade IDS
		-Change Source
		-Packet Fragmentation
		-Spoofing IP
		-Proxy / Daisy Chaining