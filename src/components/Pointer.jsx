import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { BallCollider, RigidBody } from '@react-three/rapier'

const Pointer = () => {
    const pointerRef = useRef()
    const vec = useMemo(() => new THREE.Vector3(), [])
    useFrame(({ pointer, viewport }) => {
        if (pointerRef.current) {
            pointerRef.current.setNextKinematicTranslation(
                vec.set((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 0)
            )
        }
    })

    return (
        <RigidBody position={[20, 20, 20]} type="kinematicPosition" colliders={false} ref={pointerRef}>
            <BallCollider args={[0.1]}/>
        </RigidBody>
    )
}

export default Pointer
