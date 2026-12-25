import cv2,numpy as np,sys
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:];h=w*9//16
I=[cv2.resize(cv2.imread(f),(w,h),interpolation=cv2.INTER_AREA) for f in F]
while len(I)%c: I.append(np.zeros((h,w,3),np.uint8))
I=[cv2.copyMakeBorder(i,3,3,3,3,cv2.BORDER_CONSTANT,value=(60,60,60)) for i in I]
cv2.imwrite(o,np.vstack([np.hstack(I[i:i+c]) for i in range(0,len(I),c)]),[1,90])
