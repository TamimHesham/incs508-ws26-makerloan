import json, urllib.request, urllib.error, time
base='http://127.0.0.1:4174'; D=86400000

def call(a,action=None,id='',fields=None):
 u=base+'/api/state?account='+a
 try:
  if action:
   rev=call(a)['revision']; req=urllib.request.Request(u,json.dumps(dict(action=action,id=id,fields=fields or {},revision=rev)).encode(),{'Content-Type':'application/json','Origin':base})
  else: req=u
  return json.load(urllib.request.urlopen(req))
 except urllib.error.HTTPError as e:return json.load(e)
def check(label,condition):
 assert condition,label
 print('PASS',label)
call('lea','reset'); l=call('lea')['db']; loan=next(x for x in l['loans'] if x['id']=='demo-active'); end=loan['end']; now=int(time.time()*1000)
check('R16 own records',all(x['borrower']=='lea' for x in l['loans']+l['reservations']))
check('R20 other history hidden',not call('ahmed')['db']['loans'])
check('R17 foreign cancellation denied','error' in call('ahmed','cancel','demo-reservation'))
check('R17 cancellation succeeds','db' in call('lea','cancel','demo-reservation'))
check('R17 slot released',not next(x for x in call('ahmed')['db']['items'] if x['id']=='ELC-00072')['availabilityBookings'])
check('R17 repeat rejected','error' in call('lea','cancel','demo-reservation'))
check('R18 foreign extension denied','error' in call('ahmed','extend','demo-active',{'end':end+D}))
check('R18 approval',call('lea','extend','demo-active',{'end':end+D})['db']['extensionRequests'][-1]['status']=='Approved')
check('R18 original due preserved',next(x for x in call('lea')['db']['loans'] if x['id']=='demo-active')['originalEnd']==end)
check('R18 invalid date rejected',call('lea','extend','demo-active',{'end':end})['db']['extensionRequests'][-1]['status']=='Rejected')
check('R18 seven day limit',call('lea','extend','demo-active',{'end':end+10*D})['db']['extensionRequests'][-1]['status']=='Rejected')
check('R18 overdue rejected',call('maya','extend','demo-overdue',{'end':now+D})['db']['extensionRequests'][-1]['status']=='Rejected')
check('R18 conflicting booking setup','db' in call('ahmed','reserve','MSR-00108',{'start':end+2*D,'end':end+3*D}))
check('R18 conflict rejected',call('lea','extend','demo-active',{'end':end+2*D})['db']['extensionRequests'][-1]['status']=='Rejected')
check('R18 due unchanged after rejection',next(x for x in call('lea')['db']['loans'] if x['id']=='demo-active')['end']==end+D)
check('R19 foreign history denied','error' in call('ahmed','rebook','demo-history',{'start':now+D,'end':now+2*D}))
check('R19 rebook success','db' in call('lea','rebook','demo-history',{'start':now+D,'end':now+2*D}))
check('R19 conflict denied','error' in call('lea','rebook','demo-history',{'start':now+D,'end':now+2*D}))
check('R20 historical record unchanged',next(x for x in call('lea')['db']['loans'] if x['id']=='demo-history')==next(x for x in l['loans'] if x['id']=='demo-history'))
check('F5 manager removed','error' in call('manager'))
check('R06 onsite restriction','error' in call('ahmed','reserve','VR-00048',{'start':now+D,'end':now+2*D}))
check('R10 overdue hold','error' in call('maya','reserve','PWR-00231',{'start':now+D,'end':now+2*D}))
check('R11 safety restriction','error' in call('desk','checkout',fields={'borrower':'lea','item':'PWR-00231','start':now-1000,'end':now+D}))
check('R07 checkout','db' in call('desk','checkout',fields={'borrower':'ahmed','item':'PWR-00231','start':now-1000,'end':now+D}))
new=next(x for x in call('desk')['db']['loans'] if x['item']=='PWR-00231')
check('R08 return damaged','db' in call('desk','checkIn',new['id'],{'returned':now,'condition':'Damaged'}))
check('R02 damaged unavailable',next(x for x in call('lea')['db']['items'] if x['id']=='PWR-00231')['condition']=='Damaged')
call('lea','reset')
