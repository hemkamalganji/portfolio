import {Canvas,useFrame} from '@react-three/fiber';import {useMemo,useRef} from 'react'
function Net({still}){const g=useRef()
 const [p,l]=useMemo(()=>{const n=Array.from({length:70},(_,i)=>{const y=1-i/34.5,r=Math.sqrt(1-y*y),t=i*2.4;return[r*Math.cos(t)*2.3,y*2.3,r*Math.sin(t)*2.3]})
  const l=[];n.forEach((a,i)=>n.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<1.1)l.push(...a,...b)}))
  return[new Float32Array(n.flat()),new Float32Array(l)]},[])
 useFrame(({pointer},d)=>{if(still)return;g.current.rotation.y+=d*.12;g.current.rotation.x+=(pointer.y*.3-g.current.rotation.x)*.05})
 return <group ref={g}><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[p,3]}/></bufferGeometry><pointsMaterial color="#4cd7f6" size={.09}/></points>
 <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[l,3]}/></bufferGeometry><lineBasicMaterial color="#8b7bff" transparent opacity={.4}/></lineSegments></group>}
export default function Scene(){const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 return <Canvas dpr={[1,1.5]} camera={{position:[0,0,3.9],fov:75}} eventSource={document.body} eventPrefix="client" aria-hidden="true"><Net still={still}/></Canvas>}
